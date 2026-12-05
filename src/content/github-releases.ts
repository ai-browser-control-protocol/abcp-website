/** Resolves global desktop installers from public GitHub Releases. */
import { EMPTY_DESKTOP_RELEASE, EMPTY_DESKTOP_RELEASES, formatAssetSize, type DesktopRelease, type DesktopReleases } from "./releases";

const DEFAULT_RELEASES_URL =
  "https://api.github.com/repos/Aitheris/webcross-releases/releases?per_page=5";
const FETCH_TIMEOUT_MS = 8000;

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

function toRelease(version: string, asset: GithubReleaseAsset | undefined): DesktopRelease {
  if (typeof asset?.browser_download_url !== "string") return EMPTY_DESKTOP_RELEASE;
  if (!URL.canParse(asset.browser_download_url)) return EMPTY_DESKTOP_RELEASE;
  const url = new URL(asset.browser_download_url);
  if (url.origin !== "https://github.com" || url.username || url.password) return EMPTY_DESKTOP_RELEASE;
  return {
    url: url.href,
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
export function parseGithubReleases(releases: GithubRelease[]): DesktopReleases {
  const release = releases.find((entry) => !entry.draft);
  if (!release) return EMPTY_DESKTOP_RELEASES;

  const assets = release.assets ?? [];
  const version = release.tag_name?.trim() ?? "";

  return {
    macos: toRelease(version, pickMacInstaller(assets)),
    windows: toRelease(version, pickWindowsInstaller(assets)),
  };
}

/** Loads the newest public GitHub release in the browser. */
export async function fetchGithubReleases(url: string | undefined, signal: AbortSignal): Promise<DesktopReleases> {
  const response = await fetch(url || DEFAULT_RELEASES_URL, {
    headers: { Accept: "application/vnd.github+json" },
    credentials: "omit",
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(FETCH_TIMEOUT_MS)]),
  });

  if (!response.ok) {
    throw new Error(`GitHub releases ${response.status}`);
  }

  const payload: unknown = await response.json();
  return Array.isArray(payload) ? parseGithubReleases(payload as GithubRelease[]) : EMPTY_DESKTOP_RELEASES;
}
