import { chinaReleaseSources, readChinaReleaseFeed, type ChinaReleaseConfig, type ChinaReleaseFeed } from "./china-releases";
import { EMPTY_DESKTOP_RELEASE, formatAssetSize, type DesktopReleases } from "./releases";

const installerName = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;
const sha512 = /^[a-zA-Z0-9+/]{86}==$/;

export async function fetchInvitationReleases(
  config: ChinaReleaseConfig,
): Promise<DesktopReleases> {
  const sources = chinaReleaseSources(config);
  const metadataRequest = (): RequestInit => ({
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(2000),
  });

  async function publishedVersion(feed: ChinaReleaseFeed) {
    for (const { base } of sources) {
      const url = new URL(feed, base);
      try {
        const metadata = await readChinaReleaseFeed(url, metadataRequest());
        if (metadata) return metadata.version;
      } catch (error) {
        console.error(`Failed to load invitation release version from ${url.href}`, error);
      }
    }
  }

  async function installer(platform: "mac" | "win", extension: ".dmg" | ".exe", feed: ChinaReleaseFeed) {
    const version = await publishedVersion(feed);
    if (!version) return EMPTY_DESKTOP_RELEASE;
    const prefix = `channels/invite/cn/versions/v${version}/${platform}/`;
    for (const { base } of sources) {
      const manifestUrl = new URL(`${prefix}manifest.json`, base);
      try {
        const response = await fetch(manifestUrl, metadataRequest());
        if (!response.ok) {
          await response.body?.cancel();
          continue;
        }
        const manifest: unknown = await response.json();
        if (!manifest || typeof manifest !== "object") continue;
        const record = manifest as Record<string, unknown>;
        if (record.schemaVersion !== 1 || record.variant !== "invite" || record.region !== "cn"
          || record.version !== version || record.platform !== platform) continue;
        const { name, size, sha512: checksum } = record;
        if (typeof name !== "string" || !installerName.test(name) || !name.endsWith(extension)
          || typeof size !== "number" || !Number.isSafeInteger(size) || size <= 0
          || typeof checksum !== "string" || !sha512.test(checksum)) continue;
        return { url: new URL(prefix + name, base).href, version: `v${version}`, size: formatAssetSize(size) };
      } catch (error) {
        console.error(`Failed to load invitation release from ${manifestUrl.href}`, error);
      }
    }
    return EMPTY_DESKTOP_RELEASE;
  }

  const [macos, windows] = await Promise.all([
    installer("mac", ".dmg", "latest-mac.yml"),
    installer("win", ".exe", "latest.yml"),
  ]);
  return { macos, windows };
}
