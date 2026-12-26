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

const globalUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL!);
const chinaUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL_CN!);
const chinaOrigin = new URL(process.env.NEXT_PUBLIC_CN_ORIGIN_URL!);

export const site = {
  name: "WebCross",
  url: globalUrl.origin,
  defaultLocale: DEFAULT_LOCALE,
  copyrightYear: 2026,
  email: `service@${globalUrl.hostname}`,
  chinaEmail: `service@${chinaUrl.hostname}`,
  /**
   * Operating company. Chinese pages show the registered Chinese name and
   * address; every other locale shows the English ones. Read through
   * `companyFor(locale)` rather than picking a variant by hand.
   */
  company: {
    zh: {
      name: "深圳一页知行科技有限公司",
      address: "深圳市南山区桃园街道平山社区留仙大道4093号南山云谷创新产业园综合服务楼116",
    },
    en: {
      name: "Aitheris Ltd.",
      address:
        "Room 116, Comprehensive Service Building, Nanshan Cloud Valley Innovation Industrial Park, 4093 Liuxian Avenue, Pingshan Community, Taoyuan Subdistrict, Nanshan District, Shenzhen, Guangdong, China",
    },
  },
  icp: "粤ICP备2026196791号-1",
  icpUrl: "https://beian.miit.gov.cn/",
  /** Public-security (police) network filing; links to the MPS query page for this filing code. */
  policeFiling: "粤公网安备44030002021191号",
  policeFilingUrl: "https://beian.mps.gov.cn/#/query/webSearch?code=44030002021191",
  /** Filed mainland-China domains (without www prefix); China-only compliance content renders only on these. */
  chinaHosts: [chinaUrl.hostname],
  chinaOriginHost: chinaOrigin.hostname,
  /** Unfiled global domains; the middleware geo-split (CN -> chinaHosts) applies only to these. */
  globalHosts: [globalUrl.hostname],
  /** Per-locale canonical host for hreflang/SEO: Chinese content is attributed to the filed .cn site. */
  localeHosts: {
    zh: chinaUrl.origin,
    en: globalUrl.origin,
    ja: globalUrl.origin,
    ko: globalUrl.origin,
  } as Record<Locale, string>,
  systems: "macOS 13+ / Windows 10 & 11",
  github: {
    owner: process.env.GITHUB_REPO_OWNER ?? "Aitheris",
    repo: process.env.GITHUB_REPO_NAME ?? "webcross-releases",
  },
};

/** The operating company's name and address in the form shown to this locale. */
export function companyFor(locale: Locale): { name: string; address: string } {
  return locale === "zh" ? site.company.zh : site.company.en;
}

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
