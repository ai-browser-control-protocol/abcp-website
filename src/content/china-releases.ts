/** Resolves China installers from the COS and R2 update feeds. */
import { load } from "js-yaml";
import { EMPTY_DESKTOP_RELEASE, formatAssetSize, type DesktopRelease, type DesktopReleases } from "./releases";

/** Public distribution settings for the China download page. */
export type ChinaReleaseConfig = { cosUrl?: string; r2Url?: string; primary?: string };

const DEFAULT_CHINA_COS_URL = "https://storage.webcrossai.cn/installers/";
const DEFAULT_CHINA_R2_URL = "https://dl-cn.webcross.ai/installers/";
const DEFAULT_CHINA_PREFERRED: "cos" | "r2" = "r2";
const CHINA_FEED_TIMEOUT_MS = 2000;
const RELEASE_VERSION = /^\d+\.\d+\.\d+(?:-beta)?$/;
const ASSET_NAME = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function fetchChinaInstaller(
  base: URL,
  platform: "mac" | "win",
  feed: "latest-mac.yml" | "latest.yml",
  extension: ".dmg" | ".exe",
  signal: AbortSignal,
): Promise<DesktopRelease> {
  try {
    const response = await fetch(new URL(feed, base), {
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.any([signal, AbortSignal.timeout(CHINA_FEED_TIMEOUT_MS)]),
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
    if (!signal.aborted) console.error(`Failed to load China desktop release from ${new URL(feed, base).href}`, error);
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

/** Reads China update feeds and falls back to the secondary source per platform. */
export async function fetchChinaReleases(
  config: ChinaReleaseConfig,
  signal: AbortSignal,
): Promise<DesktopReleases> {
  const preferred = config.primary?.trim() || DEFAULT_CHINA_PREFERRED;
  if (preferred !== "cos" && preferred !== "r2") {
    throw new Error("WEBCROSS_CDN_CN must be cos or r2");
  }
  const cos = chinaBase(config.cosUrl?.trim() || DEFAULT_CHINA_COS_URL, "WEBCROSS_COS_URL_CN");
  const r2 = chinaBase(config.r2Url?.trim() || DEFAULT_CHINA_R2_URL, "WEBCROSS_R2_URL_CN");
  if (cos.href === r2.href) throw new Error("China COS and R2 require separate public URLs");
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
