import { afterEach, describe, expect, it, vi } from "vitest";
import { formatAssetSize } from "./releases";
import { fetchInvitationReleases } from "./invite-releases";

describe("fetchInvitationReleases", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("loads invitation sizes and both download links with one regional request", async () => {
    const fetch = vi.fn(async () => Response.json({
      macos: { version: "1.3.0", size: 104857600 },
      windows: { version: "1.2.0", size: 2048 },
    }));
    vi.stubGlobal("fetch", fetch);
    const result = await fetchInvitationReleases();
    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      new URL("https://account.cn.example/api/v1/releases/latest?variant=invite"),
      expect.objectContaining({ headers: { "X-WebCross-Client": "website" } }),
    );
    expect(result.macos).toEqual({
      url: "/api/releases/invite/macos/1.3.0",
      backup: "/api/releases/invite/macos/1.3.0?source=backup",
      version: "v1.3.0",
      size: "100 MB",
    });
    expect(result.windows.url).toBe("/api/releases/invite/windows/1.2.0");
  });

  it("keeps the available platform when one manifest is missing", async () => {
    vi.stubGlobal("fetch", async () => Response.json({ windows: { version: "1.2.0", size: 2048 } }));
    const result = await fetchInvitationReleases();
    expect(result.macos.url).toBe("");
    expect(result.windows.size).toBe("2 KB");
  });

  it("keeps downloads unavailable when the regional request fails", async () => {
    vi.stubGlobal("fetch", async () => new Response(null, { status: 503 }));
    const result = await fetchInvitationReleases();
    expect(result.macos.url).toBe("");
    expect(result.windows.url).toBe("");
  });
});

describe("formatAssetSize", () => {
  it("rounds installer payloads the way GitHub's UI does", () => {
    expect(formatAssetSize(321000807)).toBe("306 MB");
    expect(formatAssetSize(354765896)).toBe("338 MB");
  });
});
