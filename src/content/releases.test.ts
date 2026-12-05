/**
 * Installer selection from GitHub assets and the China COS update feeds.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  formatAssetSize,
  parseDesktopReleases,
  type GithubRelease,
} from "./releases";

const BETA_090: GithubRelease = {
  tag_name: "v0.9.0-beta",
  draft: false,
  assets: [
    { name: "builder-debug.yml", size: 8028, browser_download_url: "https://example.com/builder-debug.yml" },
    { name: "latest-mac.yml", size: 528, browser_download_url: "https://example.com/latest-mac.yml" },
    { name: "latest.yml", size: 360, browser_download_url: "https://example.com/latest.yml" },
    {
      name: "WebCross-0.9.0-beta-arm64-mac.zip",
      size: 312062675,
      browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.0-beta/WebCross-0.9.0-beta-arm64-mac.zip",
    },
    {
      name: "WebCross-0.9.0-beta-arm64-mac.zip.blockmap",
      size: 326656,
      browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.0-beta/WebCross-0.9.0-beta-arm64-mac.zip.blockmap",
    },
    {
      name: "WebCross-0.9.0-beta-arm64.dmg",
      size: 321000807,
      browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.0-beta/WebCross-0.9.0-beta-arm64.dmg",
    },
    {
      name: "WebCross-0.9.0-beta-arm64.dmg.blockmap",
      size: 332800,
      browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.0-beta/WebCross-0.9.0-beta-arm64.dmg.blockmap",
    },
    {
      name: "WebCross-Setup-0.9.0-beta.exe",
      size: 354765896,
      browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.0-beta/WebCross-Setup-0.9.0-beta.exe",
    },
    {
      name: "WebCross-Setup-0.9.0-beta.exe.blockmap",
      size: 357376,
      browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.0-beta/WebCross-Setup-0.9.0-beta.exe.blockmap",
    },
  ],
};

describe("formatAssetSize", () => {
  it("rounds installer payloads the way GitHub's UI does", () => {
    expect(formatAssetSize(321000807)).toBe("306 MB");
    expect(formatAssetSize(354765896)).toBe("338 MB");
  });
});

describe("parseDesktopReleases", () => {
  it("picks the v0.9.0-beta dmg and setup exe, not zip or blockmap", () => {
    const releases = parseDesktopReleases([BETA_090]);

    expect(releases.macos).toEqual({
      url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.0-beta/WebCross-0.9.0-beta-arm64.dmg",
      version: "v0.9.0-beta",
      size: "306 MB",
    });
    expect(releases.windows).toEqual({
      url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.0-beta/WebCross-Setup-0.9.0-beta.exe",
      version: "v0.9.0-beta",
      size: "338 MB",
    });
  });

  it("keeps matching when the tag and filenames move forward", () => {
    const next: GithubRelease = {
      tag_name: "v0.9.1-beta",
      assets: [
        {
          name: "WebCross-0.9.1-beta-arm64.dmg",
          size: 330000000,
          browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.1-beta/WebCross-0.9.1-beta-arm64.dmg",
        },
        {
          name: "WebCross-Setup-0.9.1-beta.exe",
          size: 360000000,
          browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v0.9.1-beta/WebCross-Setup-0.9.1-beta.exe",
        },
      ],
    };

    const releases = parseDesktopReleases([next, BETA_090]);
    expect(releases.macos.url).toContain("v0.9.1-beta/WebCross-0.9.1-beta-arm64.dmg");
    expect(releases.windows.url).toContain("v0.9.1-beta/WebCross-Setup-0.9.1-beta.exe");
    expect(releases.macos.version).toBe("v0.9.1-beta");
  });

  it("skips drafts so a shipping pre-release still wins", () => {
    const releases = parseDesktopReleases([
      { tag_name: "v0.9.2-beta", draft: true, assets: BETA_090.assets },
      BETA_090,
    ]);
    expect(releases.macos.version).toBe("v0.9.0-beta");
  });

  it("prefers the arm64 dmg when several mac installers ship", () => {
    const releases = parseDesktopReleases([
      {
        tag_name: "v1.0.0",
        assets: [
          {
            name: "WebCross-1.0.0-x64.dmg",
            size: 1,
            browser_download_url: "https://example.com/x64.dmg",
          },
          {
            name: "WebCross-1.0.0-arm64.dmg",
            size: 2,
            browser_download_url: "https://example.com/arm64.dmg",
          },
        ],
      },
    ]);
    expect(releases.macos.url).toBe("https://example.com/arm64.dmg");
  });

  it("leaves a platform empty when only auto-update archives are present", () => {
    const releases = parseDesktopReleases([
      {
        tag_name: "v0.9.0-beta",
        assets: [
          {
            name: "WebCross-0.9.0-beta-arm64-mac.zip",
            size: 1,
            browser_download_url: "https://example.com/mac.zip",
          },
        ],
      },
    ]);
    expect(releases.macos.url).toBe("");
    expect(releases.windows.url).toBe("");
  });

  it("returns empty config when GitHub sent nothing usable", () => {
    expect(parseDesktopReleases([])).toEqual({
      macos: { url: "", version: "", size: "" },
      windows: { url: "", version: "", size: "" },
    });
  });
});

describe("China COS releases", () => {
  const base = "https://storage.webcrossai.cn/installers/";
  const macPath = "versions/v1.3.0-beta/mac/WebCross-arm64.dmg";
  const winPath = "versions/v1.2.0/win/WebCross-Setup.exe";
  const macFeed = `version: 1.3.0-beta
path: versions/v1.3.0-beta/mac/WebCross-arm64.zip
files:
  - url: versions/v1.3.0-beta/mac/WebCross-arm64.zip
    size: 1024
  - url: ${macPath}
    size: 2048
`;
  const winFeed = `version: 1.2.0
files:
  - url: ${winPath}
    size: 3072
`;

  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("WEBCROSS_UPDATE_URL_CN", undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  async function loadDesktopReleases(china: boolean) {
    const { getDesktopReleases } = await import("./releases");
    return getDesktopReleases(china);
  }

  function mockFeeds(mac: Response, win: Response, feedBase = base) {
    const fetch = vi.fn(async (url: URL) => {
      if (url.href === `${feedBase}latest-mac.yml`) return mac;
      if (url.href === `${feedBase}latest.yml`) return win;
      throw new Error(`Unexpected request: ${url.href}`);
    });
    vi.stubGlobal("fetch", fetch);
    return fetch;
  }

  it("uses each platform's own version and selects the macOS DMG from files", async () => {
    const fetch = mockFeeds(new Response(macFeed), new Response(winFeed));

    expect(await loadDesktopReleases(true)).toEqual({
      macos: { url: `${base}${macPath}`, version: "v1.3.0-beta", size: "2 KB" },
      windows: { url: `${base}${winPath}`, version: "v1.2.0", size: "3 KB" },
    });
    expect(fetch.mock.calls.map(([url]) => url.href)).toEqual([
      `${base}latest-mac.yml`,
      `${base}latest.yml`,
    ]);
  });

  it("uses the override for both feed requests and installer links", async () => {
    const override = "https://downloads.example.test/installers";
    vi.stubEnv("WEBCROSS_UPDATE_URL_CN", override);
    const fetch = mockFeeds(new Response(macFeed), new Response(winFeed), `${override}/`);

    const releases = await loadDesktopReleases(true);
    expect(releases.macos.url).toBe(`${override}/${macPath}`);
    expect(releases.windows.url).toBe(`${override}/${winPath}`);
    expect(fetch.mock.calls.map(([url]) => url.href)).toEqual([
      `${override}/latest-mac.yml`,
      `${override}/latest.yml`,
    ]);
  });

  it("keeps macOS available when the Windows feed has not been published", async () => {
    mockFeeds(new Response(macFeed), new Response(null, { status: 404 }));

    const releases = await loadDesktopReleases(true);
    expect(releases.macos.url).toBe(`${base}${macPath}`);
    expect(releases.windows).toEqual({ url: "", version: "", size: "" });
  });

  it.each([
    ["malformed YAML", "version: [", 200],
    ["an upstream error", "", 503],
    ["a different origin", macFeed.replace(macPath, "https://other.test/setup.dmg"), 200],
    ["a different version path", macFeed.replace(macPath, "versions/v1.2.0/mac/setup.dmg"), 200],
    ["a path with traversal", macFeed.replace(macPath, "versions/v1.3.0-beta/mac/../setup.dmg"), 200],
  ])("keeps Windows available when macOS returns %s", async (_label, body, status) => {
    const fetch = mockFeeds(new Response(body, { status }), new Response(winFeed));
    vi.spyOn(console, "error").mockImplementation(() => {});

    const releases = await loadDesktopReleases(true);
    expect(releases.macos).toEqual({ url: "", version: "", size: "" });
    expect(releases.windows.url).toBe(`${base}${winPath}`);
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("uses GitHub for the global site", async () => {
    const fetch = vi.fn(async () => Response.json([BETA_090]));
    vi.stubGlobal("fetch", fetch);

    const releases = await loadDesktopReleases(false);
    expect(releases.macos.version).toBe(BETA_090.tag_name);
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining("api.github.com"), expect.anything());
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
