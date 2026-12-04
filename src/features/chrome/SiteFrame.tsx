/**
 * Official chrome: top navigation, long-page stage, footer.
 */
"use client";

import type { ReactNode } from "react";
import type { ChromeCopy, GithubNavDisplay } from "@/content/models";
import { PageStage } from "@/features/exhibition/PageStage";
import { ClosingCta } from "./ClosingCta";
import { Footer } from "./Footer";
import { TopNav } from "./TopNav";
import { WeComContact } from "./WeComContact";

export function SiteFrame({
  chrome,
  github,
  legal,
  children,
}: {
  chrome: ChromeCopy;
  github: GithubNavDisplay;
  /** Dynamic footer legal-links section rendered server-side per request host; passed from [locale]/layout. */
  legal?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="site">
      <TopNav chrome={chrome} github={github} />
      <PageStage chrome={chrome}>{children}</PageStage>
      <ClosingCta />
      <Footer chrome={chrome} github={github} legal={legal} />
      {chrome.locale === "zh" && <WeComContact />}
    </div>
  );
}
