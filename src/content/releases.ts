/** Shared data for the desktop download cards. */
export type DesktopPlatform = "macos" | "windows";

/** Installer fields the download page can render or navigate to. */
export type DesktopRelease = {
  url: string;
  version: string;
  size: string;
};

export type DesktopReleases = Record<DesktopPlatform, DesktopRelease>;

export const EMPTY_DESKTOP_RELEASE: DesktopRelease = {
  url: "",
  version: "",
  size: "",
};

export const EMPTY_DESKTOP_RELEASES: DesktopReleases = {
  macos: EMPTY_DESKTOP_RELEASE,
  windows: EMPTY_DESKTOP_RELEASE,
};

export function formatAssetSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  const megabyte = 1024 * 1024;
  if (bytes >= megabyte) return `${Math.round(bytes / megabyte)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${Math.round(bytes)} B`;
}

export function isStableRelease(version: string): boolean {
  return Boolean(version) && !version.toLowerCase().includes("beta");
}
