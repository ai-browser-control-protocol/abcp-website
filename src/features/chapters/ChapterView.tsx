/**
 * Renders the settled chapter body from a server-built view model.
 */
import type { ChapterViewModel } from "@/content/models";
import type { SiteRegion } from "@/content/site";
import { jsonLd } from "@/features/seo/buildMetadata";
import { DownloadChapter } from "./DownloadChapter";
import { GuideChapter } from "./GuideChapter";
import { ProductChapter } from "./ProductChapter";

export function ChapterView({ model, region }: { model: ChapterViewModel; region: SiteRegion }) {
  const content =
    model.id === "product" ? (
      <ProductChapter locale={model.locale} />
    ) : model.id === "guide" && model.guide ? (
      <GuideChapter region={region} locale={model.locale} copy={model.guide} />
    ) : model.id === "download" && model.download ? (
      <DownloadChapter region={region} locale={model.locale} copy={model.download} />
    ) : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(model)) }}
      />
      {content}
    </>
  );
}
