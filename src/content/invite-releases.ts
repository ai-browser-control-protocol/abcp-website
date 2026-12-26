import { fetchLatestReleases, releaseEntry } from "./release-board";
import { releaseEndpoint } from "./release-endpoints";
import { EMPTY_DESKTOP_RELEASE, formatAssetSize, type DesktopReleases } from "./releases";

const installerName = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;
const sha512 = /^[a-zA-Z0-9+/]{86}==$/;

export async function fetchInvitationReleases(): Promise<DesktopReleases> {
  const releases = await fetchLatestReleases(true);
  const [macos, windows] = await Promise.all([
    installer("mac", releaseEntry(releases, "macos")?.version),
    installer("win", releaseEntry(releases, "windows")?.version),
  ]);
  return { macos, windows };
}

async function installer(platform: "mac" | "win", version: string | undefined) {
  if (!version) return EMPTY_DESKTOP_RELEASE;
  const base = releaseEndpoint("WEBCROSS_R2_URL_CN", "/installers/");
  const manifest = new URL(`channels/invite/cn/versions/v${version}/${platform}/manifest.json`, base);
  const response = await fetch(manifest, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(5000),
  }).catch(() => null);
  if (!response?.ok) return EMPTY_DESKTOP_RELEASE;
  const record = await response.json().catch(() => null);
  if (!record) return EMPTY_DESKTOP_RELEASE;
  const { name, size, sha512: checksum } = record;
  const extension = platform === "mac" ? ".dmg" : ".exe";
  if (
    record.schemaVersion !== 1 ||
    record.variant !== "invite" ||
    record.region !== "cn" ||
    record.platform !== platform ||
    typeof name !== "string" ||
    !installerName.test(name) ||
    !name.endsWith(extension) ||
    !Number.isSafeInteger(size) ||
    size <= 0 ||
    typeof checksum !== "string" ||
    !sha512.test(checksum)
  ) {
    return EMPTY_DESKTOP_RELEASE;
  }
  return { url: new URL(name, manifest).href, version: `v${version}`, size: formatAssetSize(size) };
}
