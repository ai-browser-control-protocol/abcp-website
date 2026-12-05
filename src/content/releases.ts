/**
 * Resolves desktop installers from the China COS archive or GitHub Releases.
 */
import { cache } from "react";
import { load } from "js-yaml";

export type DesktopPlatform = "macos" | "windows";

/** Installer fields the download page can render or navigate to. */
export type DesktopRelease = {
  url: string;
  version: string;
  size: string;
};

export type DesktopReleases = Record<DesktopPlatform, DesktopRelease>;

/** GitHub release subset used by the installer matcher. */
export type GithubReleaseAsset = {
  name: string;
  size: number;
  browser_download_url: string;
};

export type GithubRelease = {
  draft?: boolean;
  tag_name: string;
  assets?: GithubReleaseAsset[];
};

export const EMPTY_DESKTOP_RELEASE: DesktopRelease = {
  url: "",
  version: "",
  size: "",
};

export const EMPTY_DESKTOP_RELEASES: DesktopReleases = {
  macos: EMPTY_DESKTOP_RELEASE,
  windows: EMPTY_DESKTOP_RELEASE,
};

const DEFAULT_RELEASES_URL =
  "https://api.github.com/repos/Aitheris/webcross-releases/releases?per_page=5";
const RELEASES_URL = process.env.GITHUB_RELEASES_URL ?? DEFAULT_RELEASES_URL;
const DEFAULT_CHINA_INSTALLERS_URL = "https://storage.webcrossai.cn/installers/";
const CHINA_INSTALLERS_URL =
  process.env.WEBCROSS_UPDATE_URL_CN?.trim() || DEFAULT_CHINA_INSTALLERS_URL;
const REVALIDATE_SECONDS = 600; // Desktop builds are infrequent; 10 min is enough.
const FETCH_TIMEOUT_MS = 8000;
const RELEASE_VERSION = /^\d+\.\d+\.\d+(?:-beta)?$/;
const ASSET_NAME = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;
const CHINA_FEED_REVALIDATE_SECONDS = 60;

export function formatAssetSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  const megabyte = 1024 * 1024;
  if (bytes >= megabyte) return `${Math.round(bytes / megabyte)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${Math.round(bytes)} B`;
}

function toRelease(version: string, asset: GithubReleaseAsset | undefined): DesktopRelease {
  if (!asset?.browser_download_url) return EMPTY_DESKTOP_RELEASE;
  return {
    url: asset.browser_download_url,
    version,
    size: formatAssetSize(asset.size),
  };
}

/** electron-builder mac installer; never the zip or a .blockmap sidecar. */
function pickMacInstaller(assets: GithubReleaseAsset[]): GithubReleaseAsset | undefined {
  const dmgs = assets.filter((asset) => /^WebCross-.*\.dmg$/i.test(asset.name));
  return dmgs.find((asset) => /arm64/i.test(asset.name)) ?? dmgs[0];
}

/** electron-builder NSIS installer; `.exe.blockmap` does not match `\.exe$`. */
function pickWindowsInstaller(assets: GithubReleaseAsset[]): GithubReleaseAsset | undefined {
  return assets.find((asset) => /^WebCross-Setup-.*\.exe$/i.test(asset.name));
}

/**
 * Maps the newest non-draft GitHub release (pre-releases included) onto
 * the two download buttons. Missing assets stay empty so the UI can toast.
 */
export function parseDesktopReleases(releases: GithubRelease[]): DesktopReleases {
  const release = releases.find((entry) => !entry.draft);
  if (!release) return EMPTY_DESKTOP_RELEASES;

  const assets = release.assets ?? [];
  const version = release.tag_name?.trim() ?? "";

  return {
    macos: toRelease(version, pickMacInstaller(assets)),
    windows: toRelease(version, pickWindowsInstaller(assets)),
  };
}

async function fetchGithubReleases(): Promise<GithubRelease[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "webcross-website",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(RELEASES_URL, {
    headers,
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`GitHub releases ${response.status}`);
  }

  const payload: unknown = await response.json();
  return Array.isArray(payload) ? (payload as GithubRelease[]) : [];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function fetchChinaInstaller(
  base: URL,
  platform: "mac" | "win",
  feed: "latest-mac.yml" | "latest.yml",
  extension: ".dmg" | ".exe",
): Promise<DesktopRelease> {
  try {
    const response = await fetch(new URL(feed, base), {
      redirect: "error",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: { revalidate: CHINA_FEED_REVALIDATE_SECONDS },
    });
    if (response.status === 404) return EMPTY_DESKTOP_RELEASE;
    if (!response.ok) throw new Error(`Update feed returned ${response.status}`);

    const metadata = load(await response.text());
    if (!isRecord(metadata) || typeof metadata.version !== "string"
      || !RELEASE_VERSION.test(metadata.version) || !Array.isArray(metadata.files)) {
      throw new Error("Invalid update feed");
    }

    const { version } = metadata;
    const prefix = `versions/v${version}/${platform}/`;
    // The macOS top-level path targets the ZIP used by the updater.
    for (const asset of metadata.files as unknown[]) {
      if (!isRecord(asset) || typeof asset.url !== "string" || !asset.url.startsWith(prefix)) continue;
      const name = asset.url.slice(prefix.length);
      if (!ASSET_NAME.test(name) || !name.endsWith(extension)) continue;
      if (typeof asset.size !== "number" || !Number.isSafeInteger(asset.size) || asset.size <= 0) continue;

      return {
        url: new URL(asset.url, base).href,
        version: `v${version}`,
        size: formatAssetSize(asset.size),
      };
    }
    throw new Error("Missing installer in update feed");
  } catch (error) {
    console.error(`Failed to load China desktop release from ${feed}`, error);
    return EMPTY_DESKTOP_RELEASE;
  }
}

async function fetchChinaReleases(): Promise<DesktopReleases> {
  if (!URL.canParse(CHINA_INSTALLERS_URL)) throw new Error("Invalid WEBCROSS_UPDATE_URL_CN");

  const base = new URL(CHINA_INSTALLERS_URL);
  if (base.protocol !== "https:" || base.username || base.password || base.search || base.hash
    || !["/installers", "/installers/"].includes(base.pathname)) {
    throw new Error("Invalid WEBCROSS_UPDATE_URL_CN");
  }
  base.pathname = "/installers/";

  const [macos, windows] = await Promise.all([
    fetchChinaInstaller(base, "mac", "latest-mac.yml", ".dmg"),
    fetchChinaInstaller(base, "win", "latest.yml", ".exe"),
  ]);
  return { macos, windows };
}

export const getDesktopReleases = cache(async (china = false): Promise<DesktopReleases> => {
  try {
    if (china) return await fetchChinaReleases();
    return parseDesktopReleases(await fetchGithubReleases());
  } catch (error) {
    console.error("Failed to load desktop releases", error);
    return EMPTY_DESKTOP_RELEASES;
  }
});
