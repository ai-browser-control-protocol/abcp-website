/** Resolves China installers from the COS and R2 release metadata. */
import { load } from "js-yaml";
import { EMPTY_DESKTOP_RELEASE, formatAssetSize, type DesktopRelease, type DesktopReleases } from "./releases";

/** Public distribution settings for the China download page. */
export type ChinaReleaseConfig = { cosUrl?: string; r2Url?: string; primary?: string };

const DEFAULT_CHINA_COS_URL = "https://storage.webcrossai.cn/installers/";
const DEFAULT_CHINA_R2_URL = "https://dl-cn.webcross.ai/installers/";
const DEFAULT_CHINA_PREFERRED: "cos" | "r2" = "cos";
const CHINA_FEED_TIMEOUT_MS = 2000;
const RELEASE_VERSION = /^\d+\.\d+\.\d+(?:-beta)?$/;
const ASSET_NAME = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;

type ChinaSource = { kind: "cos" | "r2"; base: URL };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Builds the path only for supported release versions. */
export function macArchivePath(version: string): string | undefined {
  if (RELEASE_VERSION.test(version)) return `versions/v${version}/mac/manifest.json`;
}

function findInstaller(
  files: unknown[],
  prefix: string,
  extension: ".dmg" | ".exe",
  field: "url" | "path",
) {
  for (const asset of files) {
    if (!isRecord(asset)) continue;
    const location = asset[field];
    if (typeof location !== "string" || !location.startsWith(prefix)) continue;
    const name = location.slice(prefix.length);
    if (!ASSET_NAME.test(name) || !name.endsWith(extension)) continue;
    if (typeof asset.size !== "number" || !Number.isSafeInteger(asset.size) || asset.size <= 0) continue;
    return { name, size: asset.size };
  }
}

async function fetchChinaInstaller(
  { kind, base }: ChinaSource,
  platform: "mac" | "win",
  feed: "latest-mac.yml" | "latest.yml",
  extension: ".dmg" | ".exe",
  signal: AbortSignal,
): Promise<DesktopRelease> {
  const fetchMetadata = (url: URL | string) => fetch(url, {
    redirect: "error",
    credentials: "omit",
    signal: AbortSignal.any([signal, AbortSignal.timeout(CHINA_FEED_TIMEOUT_MS)]),
  });
  const feedUrl = new URL(feed, base);
  try {
    const response = await fetchMetadata(feedUrl);
    if (response.status === 404) return EMPTY_DESKTOP_RELEASE;
    if (!response.ok) throw new Error(`Update feed returned ${response.status}`);

    const metadata = load(await response.text());
    if (!isRecord(metadata) || typeof metadata.version !== "string"
      || !RELEASE_VERSION.test(metadata.version) || !Array.isArray(metadata.files)) {
      throw new Error("Invalid update feed");
    }

    const { version } = metadata;
    const prefix = `versions/v${version}/${platform}/`;
    let installer = findInstaller(metadata.files, prefix, extension, "url");
    if (!installer && platform === "mac") {
      // COS serves the archive manifest without CORS headers.
      const url = kind === "cos"
        ? `/api/china-mac-archive?version=${version}`
        : new URL(`${prefix}manifest.json`, base);
      const archive = await fetchMetadata(url);
      if (!archive.ok) throw new Error(`macOS archive manifest returned ${archive.status}`);

      const manifest: unknown = await archive.json();
      if (!isRecord(manifest) || manifest.version !== version
        || manifest.platform !== "mac" || !Array.isArray(manifest.files)) {
        throw new Error("Invalid macOS archive manifest");
      }
      const installers = manifest.files.filter((asset: unknown) => isRecord(asset) && asset.kind === "installer");
      installer = findInstaller(installers, "mac/", extension, "path");
    }
    if (!installer) throw new Error("Missing installer in release metadata");
    return {
      url: new URL(prefix + installer.name, base).href,
      version: `v${version}`,
      size: formatAssetSize(installer.size),
    };
  } catch (error) {
    if (!signal.aborted) console.error(`Failed to load China desktop release from ${feedUrl.href}`, error);
    return EMPTY_DESKTOP_RELEASE;
  }
}

function chinaBase(raw: string, name: string): URL {
  if (!URL.canParse(raw)) throw new Error(`Invalid ${name}`);
  const base = new URL(raw);
  if (base.protocol !== "https:" || base.username || base.password || base.search || base.hash
    || !["/installers", "/installers/"].includes(base.pathname)) {
    throw new Error(`Invalid ${name}`);
  }
  base.pathname = "/installers/";
  return base;
}

/** Resolves the public COS base for both the download page and its metadata route. */
export function chinaCosBase(override?: string): URL {
  return chinaBase(override?.trim() || DEFAULT_CHINA_COS_URL, "WEBCROSS_COS_URL_CN");
}

/** Reads China update feeds and falls back to the secondary source per platform. */
export async function fetchChinaReleases(
  config: ChinaReleaseConfig,
  signal: AbortSignal,
): Promise<DesktopReleases> {
  const preferred = config.primary?.trim() || DEFAULT_CHINA_PREFERRED;
  if (preferred !== "cos" && preferred !== "r2") {
    throw new Error("WEBCROSS_CDN_CN must be cos or r2");
  }
  const cos: ChinaSource = { kind: "cos", base: chinaCosBase(config.cosUrl) };
  const r2: ChinaSource = {
    kind: "r2",
    base: chinaBase(config.r2Url?.trim() || DEFAULT_CHINA_R2_URL, "WEBCROSS_R2_URL_CN"),
  };
  if (cos.base.href === r2.base.href) throw new Error("China COS and R2 require separate public URLs");
  const [primary, backup] = preferred === "cos" ? [cos, r2] : [r2, cos];

  async function installer(
    platform: "mac" | "win",
    feed: "latest-mac.yml" | "latest.yml",
    extension: ".dmg" | ".exe",
  ) {
    const release = await fetchChinaInstaller(primary, platform, feed, extension, signal);
    if (release.url || signal.aborted) return release;
    return fetchChinaInstaller(backup, platform, feed, extension, signal);
  }

  const [macos, windows] = await Promise.all([
    installer("mac", "latest-mac.yml", ".dmg"),
    installer("win", "latest.yml", ".exe"),
  ]);
  return { macos, windows };
}
