/**
 * Download chapter entry point. All locales share the same release-board
 * layout and receive public download configuration from the server.
 */
import type { SiteRegion } from "@/content/site";
import { getCases } from "@/content/use-cases";
import type { DesktopReleases } from "@/content/releases";
import type { Locale } from "@/content/types";
import { getMessages, type Messages } from "@/i18n/messages";
import { ReleaseBoard, RegionalDownload } from "./RegionalDownload";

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

  if (releases !== undefined) return <ReleaseBoard {...view} releases={releases} />;

  return <RegionalDownload {...view} region={region} />;
}
