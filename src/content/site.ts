/**
 * Canonical site-wide values shared by SEO, navigation, and footer rendering.
 */
import { DEFAULT_LOCALE } from "./types";

export const site = {
  name: "WebCross",
  url: process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://webcross.ai",
  defaultLocale: DEFAULT_LOCALE,
  copyrightYear: 2026,
  email: "service@webcross.ai",
  icp: "粤ICP备2026196791号-1",
  icpUrl: "https://beian.miit.gov.cn/",
  /** Filed mainland-China domains (without www prefix); China-only compliance content renders only on these. */
  chinaHosts: ["webcrossai.cn"],
  /** Unfiled global domains; the middleware geo-split (CN -> chinaHosts) applies only to these. */
  globalHosts: ["webcross.ai"],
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
