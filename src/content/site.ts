/**
 * Canonical site-wide values shared by SEO, navigation, and footer rendering.
 */
import { DEFAULT_LOCALE, type Locale } from "./types";

/** Build-time variants of the public site. */
export const SITE_REGIONS = ["cn", "global"] as const;
export type SiteRegion = (typeof SITE_REGIONS)[number];

export function isSiteRegion(value: string): value is SiteRegion {
  return SITE_REGIONS.some((region) => region === value);
}

export const site = {
  name: "WebCross",
  url: process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://webcross.ai",
  defaultLocale: DEFAULT_LOCALE,
  copyrightYear: 2026,
  email: "service@webcross.ai",
  chinaEmail: "service@webcrossai.cn",
  icp: "粤ICP备2026196791号-1",
  icpUrl: "https://beian.miit.gov.cn/",
  /** Filed mainland-China domains (without www prefix); China-only compliance content renders only on these. */
  chinaHosts: ["webcrossai.cn"],
  chinaOriginHost: "cn-origin.webcross.ai",
  /** Unfiled global domains; the middleware geo-split (CN -> chinaHosts) applies only to these. */
  globalHosts: ["webcross.ai"],
  /** Per-locale canonical host for hreflang/SEO: Chinese content is attributed to the filed .cn site. */
  localeHosts: {
    zh: "https://webcrossai.cn",
    en: "https://webcross.ai",
    ja: "https://webcross.ai",
    ko: "https://webcross.ai",
  } as Record<Locale, string>,
  systems: "macOS 13+ / Windows 10 & 11",
  github: {
    owner: process.env.GITHUB_REPO_OWNER ?? "Aitheris",
    repo: process.env.GITHUB_REPO_NAME ?? "webcross-releases",
  },
};

/** Whether the current host is a filed mainland-China site (gates ICP filing and other compliance content). */
export function isChinaHost(host: string): boolean {
  return site.chinaHosts.includes(host.replace(/^www\./, "").toLowerCase());
}

/** Whether the current host is the unfiled global site (scope of the middleware geo-split). */
export function isGlobalHost(host: string): boolean {
  return site.globalHosts.includes(host.replace(/^www\./, "").toLowerCase());
}

export function siteUrl(...parts: string[]): string {
  const trimmed = parts
    .map((part) => part.replace(/^\/+|\/+$/g, ""))
    .filter(Boolean)
    .join("/");
  return trimmed ? `${site.url}/${trimmed}` : site.url;
}

/** Like siteUrl, but the host follows the locale: zh -> webcrossai.cn, others -> webcross.ai.
 *  Used by hreflang/canonical/sitemap so each language points at its designated domain. */
export function localeUrl(locale: Locale, ...parts: string[]): string {
  const trimmed = parts
    .map((part) => part.replace(/^\/+|\/+$/g, ""))
    .filter(Boolean)
    .join("/");
  const base = site.localeHosts[locale];
  return trimmed ? `${base}/${trimmed}` : base;
}
