/**
 * Download chapter entry point. All locales share the same release-board
 * layout and receive public download configuration from the server.
 */
import type { SiteRegion } from "@/content/site";
import { getCases } from "@/content/use-cases";
import type { DesktopReleases } from "@/content/releases";
import type { Locale } from "@/content/types";
import { getMessages, type Messages } from "@/i18n/messages";
import { ChinaDownload, ChinaDownloadBoard } from "./ChinaDownload";
import { GlobalDownload } from "./GlobalDownload";
import "@/components/ui/faq-section.css";
import "@/features/use-cases/use-cases.css";
import "./download-chapter.css";

type DownloadChapterProps = {
  region: SiteRegion;
  locale: Locale;
  copy: Messages["download"];
  releases?: DesktopReleases | null;
};

export function DownloadChapter({ region, locale, copy, releases }: DownloadChapterProps) {
  const view = {
    locale,
    copy,
    cases: getCases(locale),
    caseCategories: getMessages(locale).caseLibrary.categories,
  };

  if (releases !== undefined) return <ChinaDownloadBoard {...view} releases={releases} />;

  if (region === "cn") {
    return (
      <ChinaDownload
        {...view}
        config={{
          cosUrl: process.env.WEBCROSS_COS_URL_CN,
          r2Url: process.env.WEBCROSS_R2_URL_CN,
          primary: process.env.WEBCROSS_CDN_CN,
        }}
      />
    );
  }

  return <GlobalDownload {...view} githubUrl={publicGithubReleasesUrl()} />;
}

function publicGithubReleasesUrl(): string | undefined {
  const value = process.env.GITHUB_RELEASES_URL?.trim() ?? "";
  if (!URL.canParse(value)) return undefined;
  const url = new URL(value);
  if (url.origin !== "https://api.github.com" || url.username || url.password
    || !/^\/repos\/[\w.-]+\/[\w.-]+\/releases\/?$/.test(url.pathname)) {
    return undefined;
  }
  // Only public pagination settings may cross the server/client boundary.
  const publicUrl = new URL(url.pathname, url.origin);
  for (const key of ["page", "per_page"]) {
    const number = url.searchParams.get(key);
    if (number && /^\d+$/.test(number)) publicUrl.searchParams.set(key, number);
  }
  return publicUrl.href;
}
