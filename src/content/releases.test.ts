/**
 * Installer selection from GitHub assets and the China COS update feeds.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { formatAssetSize } from "./releases";
import { fetchChinaReleases, type ChinaReleaseConfig } from "./china-releases";
import { GET as getChinaMacArchive } from "../app/api/china-mac-archive/route";
import { fetchGithubReleases, parseGithubReleases, type GithubRelease } from "./github-releases";
import { fetchInvitationReleases } from "./invite-releases";

describe("fetchInvitationReleases", () => {
  const cosUrl = "https://cos.example/installers/";
  const r2Url = "https://r2.example/installers/";
  const version = "1.3.0-beta";
  const windowsVersion = "1.2.0";
  const prefix = `channels/invite/cn/versions/v${version}/`;
  const windowsPrefix = `channels/invite/cn/versions/v${windowsVersion}/`;
  const record = {
    schemaVersion: 1, variant: "invite", region: "cn", version,
    size: 100 * 1024 * 1024, sha512: "A".repeat(86) + "==",
  };

  afterEach(() => vi.unstubAllGlobals());

  function feed(version: string) {
    return Promise.resolve(new Response(`version: ${version}\nfiles: []\n`));
  }

  it("matches each platform's ordinary version across beta and stable releases", async () => {
    const fetch = vi.fn((url: URL) => {
      if (url.href === `${cosUrl}latest-mac.yml`) return feed(version);
      if (url.href === `${r2Url}latest.yml`) return feed(windowsVersion);
      if (url.href === `${cosUrl}${prefix}mac/manifest.json`) {
        return Promise.resolve(Response.json({ ...record, platform: "mac", name: "WebCross.dmg" }));
      }
      if (url.href === `${r2Url}${windowsPrefix}win/manifest.json`) {
        return Promise.resolve(Response.json({ ...record, version: windowsVersion, platform: "win", name: "WebCross.exe" }));
      }
      return Promise.resolve(new Response(null, { status: 404 }));
    });
    vi.stubGlobal("fetch", fetch);
    const result = await fetchInvitationReleases({ cosUrl, r2Url });
    expect(result.macos).toEqual({ url: `${cosUrl}${prefix}mac/WebCross.dmg`, version: `v${version}`, size: "100 MB" });
    expect(result.windows.url).toBe(`${r2Url}${windowsPrefix}win/WebCross.exe`);
    expect(fetch.mock.calls.map(([url]) => url.href)).toContain(`${cosUrl}${windowsPrefix}win/manifest.json`);
  });

  it("keeps the selected version when looking for the matching installer on the backup", async () => {
    const fetch = vi.fn((url: URL) => {
      if (url.href === `${r2Url}latest-mac.yml` || url.href === `${r2Url}latest.yml`) return feed(version);
      if (url.href === `${cosUrl}latest.yml`) return feed(windowsVersion);
      if (url.href === `${r2Url}${prefix}mac/manifest.json`) {
        return Promise.resolve(Response.json({ ...record, platform: "mac", name: "WebCross.dmg" }));
      }
      if (url.href === `${r2Url}${prefix}win/manifest.json`) {
        return Promise.resolve(Response.json({ ...record, platform: "win", name: "../WebCross.exe" }));
      }
      return Promise.resolve(Response.json({ ...record, version: "1.2.0", platform: "win", name: "WebCross.exe" }));
    });
    vi.stubGlobal("fetch", fetch);
    const result = await fetchInvitationReleases({ cosUrl, r2Url, primary: "r2" });
    expect(result.macos.url).toBe(`${r2Url}${prefix}mac/WebCross.dmg`);
    expect(result.windows.url).toBe("");
    expect(fetch.mock.calls.map(([url]) => url.href)).not.toContain(`${cosUrl}latest.yml`);
    expect(fetch.mock.calls.map(([url]) => url.href)).toContain(`${cosUrl}${prefix}win/manifest.json`);
  });
});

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

describe("parseGithubReleases", () => {
  it("picks the v0.9.0-beta dmg and setup exe, not zip or blockmap", () => {
    const releases = parseGithubReleases([BETA_090]);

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

    const releases = parseGithubReleases([next, BETA_090]);
    expect(releases.macos.url).toContain("v0.9.1-beta/WebCross-0.9.1-beta-arm64.dmg");
    expect(releases.windows.url).toContain("v0.9.1-beta/WebCross-Setup-0.9.1-beta.exe");
    expect(releases.macos.version).toBe("v0.9.1-beta");
  });

  it("skips drafts so a shipping pre-release still wins", () => {
    const releases = parseGithubReleases([
      { tag_name: "v0.9.2-beta", draft: true, assets: BETA_090.assets },
      BETA_090,
    ]);
    expect(releases.macos.version).toBe("v0.9.0-beta");
  });

  it("prefers the arm64 dmg when several mac installers ship", () => {
    const releases = parseGithubReleases([
      {
        tag_name: "v1.0.0",
        assets: [
          {
            name: "WebCross-1.0.0-x64.dmg",
            size: 1,
            browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v1.0.0/x64.dmg",
          },
          {
            name: "WebCross-1.0.0-arm64.dmg",
            size: 2,
            browser_download_url: "https://github.com/Aitheris/webcross-releases/releases/download/v1.0.0/arm64.dmg",
          },
        ],
      },
    ]);
    expect(releases.macos.url).toBe("https://github.com/Aitheris/webcross-releases/releases/download/v1.0.0/arm64.dmg");
  });

  it("leaves a platform empty when only auto-update archives are present", () => {
    const releases = parseGithubReleases([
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
    expect(parseGithubReleases([])).toEqual({
      macos: { url: "", version: "", size: "" },
      windows: { url: "", version: "", size: "" },
    });
  });
});

describe("China COS releases", () => {
  function loadChina(config: ChinaReleaseConfig = {}, signal = new AbortController().signal) {
    return fetchChinaReleases(config, signal);
  }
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
  const zipOnlyMacFeed = macFeed.replace(`  - url: ${macPath}\n    size: 2048\n`, "");
  const macArchivePath = "versions/v1.3.0-beta/mac/manifest.json";
  const macArchive = {
    version: "1.3.0-beta",
    platform: "mac",
    files: [
      { kind: "update-package", path: "mac/WebCross-arm64.zip", size: 1024 },
      { kind: "installer", path: "mac/WebCross-arm64.dmg", size: 2048 },
    ],
  };
  const winFeed = `version: 1.2.0
files:
  - url: ${winPath}
    size: 3072
`;

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function mockFeeds(mac: Response, win: Response, feedBase = base) {
    const fetch = vi.fn(async (url: URL) => {
      if (url.href === `${feedBase}latest-mac.yml`) return mac;
      if (url.href === `${feedBase}latest.yml`) return win;
      return new Response(null, { status: 404 });
    });
    vi.stubGlobal("fetch", fetch);
    return fetch;
  }

  it("uses each platform's own version and selects the macOS DMG from files", async () => {
    const fetch = mockFeeds(new Response(macFeed), new Response(winFeed));

    expect(await loadChina()).toEqual({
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
    const fetch = mockFeeds(new Response(macFeed), new Response(winFeed), `${override}/`);

    const releases = await loadChina({ cosUrl: override });
    expect(releases.macos.url).toBe(`${override}/${macPath}`);
    expect(releases.windows.url).toBe(`${override}/${winPath}`);
    expect(fetch.mock.calls.map(([url]) => url.href)).toEqual([
      `${override}/latest-mac.yml`,
      `${override}/latest.yml`,
    ]);
  });

  it("resolves a DMG from the same COS release when its feed lists only the updater ZIP", async () => {
    const route = "/api/china-mac-archive?version=1.3.0-beta";
    const fetch = vi.fn(async (url: URL | string) => {
      if (url === route) return getChinaMacArchive(new Request(`https://webcrossai.cn${route}`));
      if (String(url) === `${base}latest-mac.yml`) return new Response(zipOnlyMacFeed);
      if (String(url) === `${base}latest.yml`) return new Response(winFeed);
      if (String(url) === `${base}${macArchivePath}`) return Response.json(macArchive);
      return new Response(null, { status: 404 });
    });
    vi.stubEnv("WEBCROSS_COS_URL_CN", base);
    vi.stubGlobal("fetch", fetch);

    expect((await loadChina()).macos).toEqual({
      url: `${base}${macPath}`, version: "v1.3.0-beta", size: "2 KB",
    });
    expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
      `${base}latest-mac.yml`, `${base}latest.yml`, route, `${base}${macArchivePath}`,
    ]);
  });

  it("rejects invalid versions at the COS archive route", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);

    const request = new Request("https://webcrossai.cn/api/china-mac-archive?version=../latest-mac.yml");
    expect((await getChinaMacArchive(request)).status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("keeps macOS available when the Windows feed has not been published", async () => {
    mockFeeds(new Response(macFeed), new Response(null, { status: 404 }));

    const releases = await loadChina();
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

    const releases = await loadChina();
    expect(releases.macos).toEqual({ url: "", version: "", size: "" });
    expect(releases.windows.url).toBe(`${base}${winPath}`);
    const urls = fetch.mock.calls.map(([url]) => String(url));
    expect(urls).not.toContain(`${base}${macPath}`);
    expect(urls).toContain("https://dl-cn.webcross.ai/installers/latest-mac.yml");
  });

  it("prefers R2 when configured and falls back to COS for the failing platform", async () => {
    const r2 = "https://mirror.example.test/installers/";
    const fetch = vi.fn(async (url: URL) => {
      if (url.href === `${r2}latest-mac.yml`) return new Response(zipOnlyMacFeed);
      if (url.href === `${r2}${macArchivePath}`) return Response.json(macArchive);
      if (url.href === `${base}latest.yml`) return new Response(winFeed);
      return new Response(null, { status: 404 });
    });
    vi.stubGlobal("fetch", fetch);

    const releases = await loadChina({ primary: "r2", r2Url: r2 });
    expect(releases.macos.url).toBe(`${r2}${macPath}`);
    expect(releases.windows.url).toBe(`${base}${winPath}`);
    expect(fetch.mock.calls.map(([url]) => url.href)).toEqual(expect.arrayContaining([
      `${r2}latest-mac.yml`, `${r2}latest.yml`, `${base}latest.yml`, `${r2}${macArchivePath}`,
    ]));
    expect(fetch).toHaveBeenCalledTimes(4);
  });

  it("stops both checks without falling back when the page request is cancelled", async () => {
    const controller = new AbortController();
    const fetch = vi.fn(async (_url: URL, options: RequestInit) => {
      controller.abort();
      expect(options.signal?.aborted).toBe(true);
      throw new DOMException("Navigation", "AbortError");
    });
    vi.stubGlobal("fetch", fetch);

    const releases = await loadChina({}, controller.signal);
    expect(releases.macos.url).toBe("");
    expect(releases.windows.url).toBe("");
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("uses GitHub for the global site", async () => {
    const fetch = vi.fn(async () => Response.json([BETA_090]));
    vi.stubGlobal("fetch", fetch);

    const releases = await fetchGithubReleases(undefined, new AbortController().signal);
    expect(releases.macos.version).toBe(BETA_090.tag_name);
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining("api.github.com"), expect.objectContaining({
      credentials: "omit",
      headers: { Accept: "application/vnd.github+json" },
    }));
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
