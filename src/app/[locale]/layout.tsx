/**
 * Locale layout: fonts, chrome, and the exhibition shell around chapter pages.
 */
import type { ReactNode } from "react";
import { Inter, Source_Serif_4 } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { getGithubNavStats, toGithubNavDisplay } from "@/content/github";
import { getChromeCopy } from "@/content/models";
import { site } from "@/content/site";
import { HTML_LANG, LOCALES, type Locale } from "@/content/types";
import { ChinaLegal } from "@/features/chrome/ChinaLegal";
import { SiteFrame } from "@/features/chrome/SiteFrame";
import { WeComContactGate } from "@/features/chrome/WeComContactGate";
import { routing } from "@/i18n/routing";
import "@/styles/base.css";
import "@/styles/common.css";
/* Last in the cascade on purpose: the local copy/type editor writes here. */
import "@/styles/editor-overrides.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const accent = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  variable: "--font-source-serif",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);
  const typed = locale as Locale;
  const chrome = getChromeCopy(typed);
  const github = toGithubNavDisplay(await getGithubNavStats());
  return (
    <html lang={HTML_LANG[typed]} className={`${inter.variable} ${accent.variable}`}>
      <body>
        <NextIntlClientProvider locale={typed} messages={{}}>
          <SiteFrame
            chrome={chrome}
            github={github}
            legal={<ChinaLegal chrome={chrome} />}
            /* Host-only gate: the WeCom entry shows on filed domains regardless
               of locale; non-China hosts stream null inside the gate's Suspense. */
            wecom={<WeComContactGate />}
          >
            {children}
          </SiteFrame>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export const metadata = {
  metadataBase: new URL(site.url),
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};
