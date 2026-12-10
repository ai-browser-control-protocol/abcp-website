/**
 * Locale × chapter sitemap using absolute placeholder URLs.
 */
import type { MetadataRoute } from "next";
import { chapterHref } from "@/content/chapters";
import { localeUrl } from "@/content/site";
import { CHAPTER_IDS, LOCALES } from "@/content/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const chapters = LOCALES.flatMap((locale) =>
    CHAPTER_IDS.map((chapter) => ({
      url: localeUrl(locale, chapterHref(locale, chapter)),
      changeFrequency: "weekly" as const,
      priority: chapter === "product" ? 1 : 0.7,
    })),
  );
  const technicalPages = LOCALES.map((locale) => ({
    url: localeUrl(locale, "solutions"),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  const aboutPages = LOCALES.map((locale) => ({
    url: localeUrl(locale, locale, "about"),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  const legalPages = LOCALES.flatMap((locale) =>
    ["privacy", "agreement"].map((page) => ({
      url: localeUrl(locale, page),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  );
  const caseDirectories = LOCALES.map((locale) => ({
    url: localeUrl(locale, "use-cases"),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
  return [...chapters, ...caseDirectories, ...technicalPages, ...aboutPages, ...legalPages];
}
