/**
 * Download chapter entry point. All locales share the same release-board
 * layout; installer URLs are resolved on the server, then the client
 * component supplies the browser-aware interactions.
 */
import { Suspense } from "react";
import { headers } from "next/headers";
import { getRequestHost, isChinaHost } from "@/content/site";
import { getDesktopReleases } from "@/content/releases";
import { getCases } from "@/content/use-cases";
import type { Locale } from "@/content/types";
import { getMessages, type Messages } from "@/i18n/messages";
import { DownloadModern } from "./DownloadModern";
import "@/components/ui/faq-section.css";
import "@/features/use-cases/use-cases.css";
import "./download-chapter.css";

type DownloadChapterProps = {
  locale: Locale;
  copy: Messages["download"];
};

export function DownloadChapter(props: DownloadChapterProps) {
  return (
    <Suspense fallback={null}>
      <DownloadChapterContent {...props} />
    </Suspense>
  );
}

async function DownloadChapterContent({
  locale,
  copy,
}: DownloadChapterProps) {
  const host = getRequestHost(await headers());
  const china = isChinaHost(host);
  const releases = await getDesktopReleases(china);
  const cases = getCases(locale);
  const caseCategories = getMessages(locale).caseLibrary.categories;
  return (
    <DownloadModern
      locale={locale}
      copy={copy}
      releases={releases}
      china={china}
      cases={cases}
      caseCategories={caseCategories}
    />
  );
}
