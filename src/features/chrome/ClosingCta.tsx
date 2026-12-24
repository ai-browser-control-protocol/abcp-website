/** Shared download invitation above the sitemap. */
"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { useLocale } from "next-intl";
import { chapterPath } from "@/content/chapters";
import { getHomeCopy } from "@/content/home";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" /></svg>;
}

function DownloadIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m-3-3 3 3 3-3M4 15v2h12v-2" /></svg>;
}

export function ClosingCta() {
  const locale = useLocale() as Locale;
  const copy = getHomeCopy(locale);

  const handleCtaPointerMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty("--mx", `${px.toFixed(1)}%`);
    event.currentTarget.style.setProperty("--my", `${py.toFixed(1)}%`);
  };

  return (
    <section className="site-closing" aria-label={copy.closing.title}>
      <div className="site-closing-inner">
        <div className="site-closing-copy">
          <span className="site-closing-kicker">Get Started</span>
          <h2>
            <span className="site-closing-title-lead">{copy.closing.title}</span>
            <span className="site-closing-title-accent">
              <mark className="site-closing-highlight">{copy.closing.titleAccent}</mark>
              <i className="site-closing-caret" aria-hidden="true" />
            </span>
          </h2>
          <p>{copy.closing.description}</p>
          <div className="site-closing-actions">
            <Link
              className="site-closing-primary"
              href={chapterPath("download")}
              onMouseMove={handleCtaPointerMove}
            >
              <span className="site-closing-cta-beam" aria-hidden="true" />
              <span className="site-closing-cta-sheen" aria-hidden="true" />
              <span className="site-closing-cta-content">
                <span className="site-closing-cta-icon">
                  <DownloadIcon />
                </span>
                <span>{copy.common.download}</span>
              </span>
            </Link>
            <Link className="site-closing-secondary" href={chapterPath("guide")}>
              <span>{copy.closing.secondary}</span>
              <Arrow />
            </Link>
          </div>
        </div>
        <div className="site-closing-figure" aria-hidden="true">
          <Image src="/folk/gift-idle.webp" alt="" width={654} height={521} />
          <Image className="site-closing-blink" src="/folk/gift-eyes.webp" alt="" width={654} height={521} />
        </div>
      </div>
    </section>
  );
}
