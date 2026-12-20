import { afterEach, expect, it, vi } from "vitest";
import { GET } from "../app/api/china-pocket/route";
import { fetchChinaAndroid } from "./china-pocket-releases";

const cos = { provider: "cos", url: "https://storage.webcrossai.cn/installers/versions/v2.1.0/android/Pocket.apk" };
const r2 = { provider: "r2", url: "https://dl-cn.webcross.ai/installers/versions/v2.1.0/android/Pocket.apk" };
const release = {
  region: "cn",
  platform: "android",
  version: "2.1.0",
  apk: { size: 1048576, sources: [r2, cos] },
};

afterEach(() => vi.unstubAllGlobals());

it.each([
  [undefined, cos, r2],
  ["cos", cos, r2],
  ["r2", r2, cos],
] as const)("uses the desktop preference %s", async (primary, first, second) => {
  vi.stubGlobal("fetch", async () => Response.json(release));
  const result = await fetchChinaAndroid({ primary }, new AbortController().signal);
  expect(result).toEqual({ version: "v2.1.0", size: "1 MB", url: first.url, backup: second.url });
});

it.each([[r2], [r2, { ...cos, url: "https://other.example/installers/Pocket.apk" }]])(
  "keeps the available source when COS is missing or invalid (%o)",
  async (...sources) => {
    vi.stubGlobal("fetch", async () => Response.json({ ...release, apk: { ...release.apk, sources } }));
    const result = await fetchChinaAndroid({}, new AbortController().signal);
    expect(result?.url).toBe(r2.url);
    expect(result?.backup).toBeUndefined();
  },
);

it.each([
  { ...release, region: "global" },
  { ...release, platform: "ios" },
  { ...release, apk: { ...release.apk, size: -1 } },
  { ...release, apk: { ...release.apk, sources: [] } },
])("rejects unavailable or incompatible releases %o", async (body) => {
  vi.stubGlobal("fetch", async () => Response.json(body));
  expect(await fetchChinaAndroid({}, new AbortController().signal)).toBeUndefined();
});

it.each([[200, 200], [204, 204], [503, 502]])("forwards release status %i without caching", async (status, expected) => {
  vi.stubGlobal("fetch", async () => status === 200 ? Response.json(release) : new Response(null, { status }));
  const response = await GET(new Request("https://webcrossai.cn/api/china-pocket"));
  expect(response.status).toBe(expected);
  expect(response.headers.get("cache-control")).toBe("no-store");
  vi.stubGlobal("fetch", async () => response);
  const result = await fetchChinaAndroid({}, new AbortController().signal);
  expect(result?.url).toBe(status === 200 ? cos.url : undefined);
});
