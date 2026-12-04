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

export function SiteFrame({
  chrome,
  github,
  legal,
  wecom,
  children,
}: {
  chrome: ChromeCopy;
  github: GithubNavDisplay;
  /** Dynamic footer legal-links section rendered server-side per request host; passed from [locale]/layout. */
  legal?: ReactNode;
  /** China-gated WeCom contact entry rendered server-side per request host; passed from [locale]/layout. */
  wecom?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="site">
      <TopNav chrome={chrome} github={github} />
      <PageStage chrome={chrome}>{children}</PageStage>
      <ClosingCta />
      <Footer chrome={chrome} github={github} legal={legal} />
      {wecom}
    </div>
  );
}
