import { chinaReleaseSources, type ChinaReleaseConfig } from "./china-releases";
import { formatAssetSize } from "./releases";

export const CHINA_APP_STORE_URL = "https://apps.apple.com/cn/app/id6847147633";

export type AndroidRelease = {
  url: string;
  backup?: string;
  version: string;
  size: string;
};

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function fetchChinaAndroid(config: ChinaReleaseConfig, signal: AbortSignal): Promise<AndroidRelease | undefined> {
  const response = await fetch("/api/china-pocket", { signal, cache: "no-store" });
  if (!response.ok || response.status === 204) return;

  const data: unknown = await response.json();
  if (!record(data) || data.region !== "cn" || data.platform !== "android") return;
  const { version, apk } = data;
  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) return;
  if (!record(apk) || !Array.isArray(apk.sources)) return;
  if (typeof apk.size !== "number" || !Number.isSafeInteger(apk.size) || apk.size <= 0) return;

  const sources: unknown[] = apk.sources;
  const urls: string[] = [];
  for (const { kind, base } of chinaReleaseSources(config)) {
    const source = sources.find((item) => record(item) && item.provider === kind);
    if (!record(source) || typeof source.url !== "string") continue;
    const url = URL.parse(source.url);
    if (!url || !url.href.startsWith(base.href) || !url.pathname.endsWith(".apk")) continue;
    urls.push(url.href);
  }
  if (!urls.length) return;
  return { url: urls[0], backup: urls[1], version: `v${version}`, size: formatAssetSize(apk.size) };
}
