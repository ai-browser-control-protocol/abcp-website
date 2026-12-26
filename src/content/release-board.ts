import { releaseEndpoint } from "./release-endpoints";
import { EMPTY_DESKTOP_RELEASE, formatAssetSize, type DesktopRelease } from "./releases";

export type Download = DesktopRelease & { backup?: string };
export type Board = { macos: Download; windows: Download; android?: Download; ios?: Download };

export function requestRelease(resource: string, china: boolean, signal?: AbortSignal) {
  const origin = releaseEndpoint(china ? "WEBCROSS_ACCOUNT_URL_CN" : "WEBCROSS_ACCOUNT_URL_GLOBAL");
  const timeout = AbortSignal.timeout(5000);
  return fetch(new URL("/api/v1/" + resource, origin), {
    headers: { "X-WebCross-Client": "website" },
    cache: "no-store",
    redirect: "manual",
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  }).catch(() => null);
}

export async function fetchLatestReleases(china: boolean, signal?: AbortSignal): Promise<unknown> {
  const response = await requestRelease("releases/latest", china, signal);
  if (response?.status !== 200) return null;
  return response.json().catch(() => null);
}

export function releaseEntry(payload: unknown, platform: keyof Board) {
  if (!payload || typeof payload !== "object") return;
  const entry = (payload as Record<string, unknown>)[platform];
  if (!entry || typeof entry !== "object") return;
  const { version, size } = entry as Record<string, unknown>;
  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) return;
  return { version, size };
}

export function parseReleases(payload: unknown, china: boolean, variant: "download" | "invite" = "download"): Board {
  function card(platform: keyof Board): Download | undefined {
    const entry = releaseEntry(payload, platform);
    if (!entry) return;
    const { version, size } = entry;
    const url = `/api/releases/${variant}/${platform}/${version}`;
    if (platform === "ios") return { url, version: "v" + version, size: "" };
    if (typeof size !== "number" || !Number.isSafeInteger(size) || size <= 0) return;
    return {
      url,
      version: "v" + version,
      size: formatAssetSize(size),
      backup: china ? url + "?source=backup" : undefined,
    };
  }
  return {
    macos: card("macos") ?? EMPTY_DESKTOP_RELEASE,
    windows: card("windows") ?? EMPTY_DESKTOP_RELEASE,
    android: card("android"),
    ios: card("ios"),
  };
}
