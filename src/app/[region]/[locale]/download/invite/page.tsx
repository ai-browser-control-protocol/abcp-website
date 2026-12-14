import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { fetchInvitationReleases } from "@/content/invite-releases";
import { getChapterModel } from "@/content/models";
import type { Locale } from "@/content/types";
import { DownloadChapter } from "@/features/chapters/DownloadChapter";
import { getMessages } from "@/i18n/messages";

type Props = { params: Promise<{ region: string; locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { seoTitle, seoDescription } = getChapterModel("download", locale);
  return { title: seoTitle, description: seoDescription, robots: { index: false, follow: false } };
}

export default async function InvitationDownloadPage({ params }: Props) {
  const { region, locale } = await params;
  if (region !== "cn") notFound();
  setRequestLocale(locale);
  const copy = getMessages(locale).download;
  return (
    <Suspense fallback={<DownloadChapter region="cn" locale={locale} copy={copy} releases={null} />}>
      <InvitationDownloads locale={locale} copy={copy} />
    </Suspense>
  );
}

async function InvitationDownloads({ locale, copy }: { locale: Locale; copy: ReturnType<typeof getMessages>["download"] }) {
  await connection();
  const releases = await fetchInvitationReleases({
    cosUrl: process.env.WEBCROSS_COS_URL_CN,
    r2Url: process.env.WEBCROSS_R2_URL_CN,
    primary: process.env.WEBCROSS_CDN_CN,
  });
  return <DownloadChapter region="cn" locale={locale} copy={copy} releases={releases} />;
}
