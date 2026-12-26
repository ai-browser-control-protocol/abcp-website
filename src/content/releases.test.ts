import { afterEach, describe, expect, it, vi } from "vitest";
import { formatAssetSize } from "./releases";
import { fetchInvitationReleases } from "./invite-releases";

describe("fetchInvitationReleases", () => {
  const latest = "https://account.webcrossai.cn/api/v1/releases/latest";
  const base = "https://dl-cn.webcross.ai/installers/channels/invite/cn/versions/";
  const mac = base + "v1.3.0/mac/";
  const win = base + "v1.2.0/win/";
  const releases = {
    macos: { version: "1.3.0", size: 1024 },
    windows: { version: "1.2.0", size: 2048 },
    android: { version: "2.0.0", size: 4096 },
  };
  const record = {
    schemaVersion: 1,
    variant: "invite",
    region: "cn",
    size: 100 * 1024 * 1024,
    sha512: "A".repeat(86) + "==",
  };
  const macManifest = { ...record, version: "1.3.0", platform: "mac", name: "WebCross.dmg" };
  const winManifest = { ...record, version: "1.2.0", platform: "win", name: "WebCross.exe" };

  afterEach(() => vi.unstubAllGlobals());

  it("uses one China release query and the invitation manifest for each desktop version", async () => {
    const fetch = vi.fn(async (url: URL) => {
      if (url.href === latest) return Response.json(releases);
      if (url.href === mac + "manifest.json") return Response.json(macManifest);
      if (url.href === win + "manifest.json") return Response.json(winManifest);
      return new Response(null, { status: 404 });
    });
    vi.stubGlobal("fetch", fetch);
    const result = await fetchInvitationReleases();
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(fetch).toHaveBeenNthCalledWith(
      1,
      new URL(latest),
      expect.objectContaining({ headers: { "X-WebCross-Client": "website" } }),
    );
    expect(result.macos).toEqual({ url: mac + "WebCross.dmg", version: "v1.3.0", size: "100 MB" });
    expect(result.windows).toEqual({ url: win + "WebCross.exe", version: "v1.2.0", size: "100 MB" });
  });

  it("does not request manifests when the latest version query fails", async () => {
    const fetch = vi.fn(async () => new Response(null, { status: 503 }));
    vi.stubGlobal("fetch", fetch);
    const result = await fetchInvitationReleases();
    expect(result.macos.url).toBe("");
    expect(result.windows.url).toBe("");
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("requests only the published platform and uses the invitation installer size", async () => {
    const fetch = vi.fn(async (url: URL) => {
      if (url.href === latest) return Response.json({ windows: { version: "1.2.0" } });
      return Response.json(winManifest);
    });
    vi.stubGlobal("fetch", fetch);
    const result = await fetchInvitationReleases();
    expect(result.macos.url).toBe("");
    expect(result.windows.size).toBe("100 MB");
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it.each(["missing", "unsafe"])("isolates a %s Windows manifest", async (failure) => {
    const fetch = vi.fn(async (url: URL) => {
      if (url.href === latest) return Response.json(releases);
      if (url.href === mac + "manifest.json") return Response.json(macManifest);
      if (failure === "missing") return new Response(null, { status: 404 });
      return Response.json({ ...winManifest, name: "../WebCross.exe" });
    });
    vi.stubGlobal("fetch", fetch);
    const result = await fetchInvitationReleases();
    expect(result.macos.url).toBe(mac + "WebCross.dmg");
    expect(result.windows.url).toBe("");
    expect(fetch).toHaveBeenCalledTimes(3);
  });
});

describe("formatAssetSize", () => {
  it("rounds installer payloads the way GitHub's UI does", () => {
    expect(formatAssetSize(321000807)).toBe("306 MB");
    expect(formatAssetSize(354765896)).toBe("338 MB");
  });
});
