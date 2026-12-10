/** Localized "About us" page: company introduction, story, and contact details. */
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getAboutCopy } from "@/content/about";
import { site, siteUrl, localeUrl, type SiteRegion } from "@/content/site";
import { HTML_LANG, LOCALES, type Locale } from "@/content/types";
import { AboutChapter } from "@/features/about/AboutChapter";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const typed = locale as Locale;
  const copy = getAboutCopy(typed);
  const title = `${copy.seo.title} · ${site.name}`;
  // Locale-prefixed like the chapter pages (routing uses localePrefix "always").
  const languages = Object.fromEntries(LOCALES.map((item) => [HTML_LANG[item], localeUrl(item, item, "about")]));
  languages["x-default"] = siteUrl("en", "about");
  return {
    title,
    description: copy.seo.description,
    alternates: { canonical: localeUrl(typed, typed, "about"), languages },
    openGraph: {
      title,
      description: copy.seo.description,
      url: localeUrl(typed, typed, "about"),
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ region: string; locale: string }>;
}) {
  const { region, locale } = await params;
  setRequestLocale(locale);
  const typed = locale as Locale;
  return <AboutChapter locale={typed} region={region as SiteRegion} copy={getAboutCopy(typed)} />;
}
