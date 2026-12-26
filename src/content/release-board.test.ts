import { afterEach, expect, it, vi } from "vitest";
import { GET } from "../app/api/releases/[...path]/route";
import { parseReleases } from "./release-board";

afterEach(() => vi.unstubAllGlobals());
const payload = {
  macos: { version: "1.0.0", size: 1024 },
  android: { version: "2.0.0", size: 2048 },
  ios: { version: "3.0.0" },
};

it.each(["cn", "global"])("loads all cards from one regional request (%s)", async (region) => {
  const fetch = vi.fn(async () => Response.json(payload));
  vi.stubGlobal("fetch", fetch);
  const suffix = region === "cn" ? "webcrossai.cn" : "webcross.ai";
  const response = await GET(new Request("https://" + suffix + "/api/releases/latest"), {
    params: Promise.resolve({ path: ["latest"] }),
  });
  expect(fetch).toHaveBeenCalledExactlyOnceWith(
    new URL("https://account." + region + ".example/api/v1/releases/latest"),
    expect.objectContaining({ headers: { "X-WebCross-Client": "website" } }),
  );
  const data = await response.json();
  expect(data.macos.url).toBe("/api/releases/download/macos/1.0.0");
  expect(data.android.version).toBe("v2.0.0");
  expect(data.ios.version).toBe("v3.0.0");
  expect(data.windows.url).toBe("");
  expect(!!data.android.backup).toBe(region === "cn");
});
it("ignores invalid versions and caller supplied download URLs", () => {
  const data = parseReleases(
    {
      ...payload,
      windows: { version: "../x", size: 1 },
      android: { ...payload.android, url: "https://other.example" },
    },
    false,
  );
  expect(data.windows.url).toBe("");
  expect(data.android?.url).toBe("/api/releases/download/android/2.0.0");
});
it("refreshes a stale download instead of substituting another version", async () => {
  vi.stubGlobal("fetch", async () => new Response(null, { status: 409 }));
  const response = await GET(
    new Request("https://webcross.ai/api/releases/download/windows/1.0.0", {
      headers: { referer: "https://webcross.ai/ja/download" },
    }),
    { params: Promise.resolve({ path: ["download", "windows", "1.0.0"] }) },
  );
  expect(response.headers.get("Location")).toBe("/ja/download?refresh=1");
});

it("forwards the China backup download directly to the versioned asset", async () => {
  const location = "https://download.example/setup.exe";
  const fetch = vi.fn(async () => Response.redirect(location, 302));
  vi.stubGlobal("fetch", fetch);
  const response = await GET(
    new Request("https://webcrossai.cn/api/releases/download/windows/1.0.0?source=backup"),
    { params: Promise.resolve({ path: ["download", "windows", "1.0.0"] }) },
  );
  expect(fetch).toHaveBeenCalledExactlyOnceWith(
    new URL("https://account.cn.example/api/v1/assets/windows/1.0.0/installer?source=backup"),
    expect.objectContaining({ redirect: "manual" }),
  );
  expect(response.headers.get("location")).toBe(location);
});

it.each(["", "?source=backup"])("keeps invitation downloads on their own route (%s)", async (query) => {
  const fetch = vi.fn(async () => new Response(null, { status: 409 }));
  vi.stubGlobal("fetch", fetch);
  const response = await GET(
    new Request("https://webcrossai.cn/api/releases/invite/windows/1.0.0" + query, {
      headers: { referer: "https://webcrossai.cn/zh/download/invite" },
    }),
    { params: Promise.resolve({ path: ["invite", "windows", "1.0.0"] }) },
  );
  expect(fetch).toHaveBeenCalledExactlyOnceWith(
    new URL("https://account.cn.example/api/v1/assets/windows/1.0.0/invite" + query),
    expect.objectContaining({ redirect: "manual" }),
  );
  expect(response.headers.get("location")).toBe("/zh/download/invite?refresh=1");
});
