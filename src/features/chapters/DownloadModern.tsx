/** Shared release board used by every localized download page. */
"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import {
  EMPTY_DESKTOP_RELEASES,
  isStableRelease,
  type DesktopReleases,
  type DesktopPlatform as Platform,
} from "@/content/releases";
import { CHINA_APP_STORE_URL, type AndroidRelease } from "@/content/china-pocket-releases";
import type { UserCase } from "@/content/use-cases";
import type { Locale } from "@/content/types";
import type { Messages } from "@/i18n/messages";
import { CaseIcon } from "@/features/use-cases/CaseIcon";

const DOWNLOAD_MARQUEE_COPY: Record<
  Locale,
  {
    title: string;
    footTitle: string;
    footSubtitle: string;
  }
> = {
  zh: {
    title: "让 WebCross 协助你工作",
    footTitle: "只要网页能够访问，皆可自动化",
    footSubtitle: "在真实独立浏览器环境中帮我完成大部分工作任务",
  },
  en: {
    title: "Let WebCross work alongside you",
    footTitle: "If a webpage is accessible, it can be automated",
    footSubtitle: "Handle most web workflows inside real, isolated browser environments",
  },
  ja: {
    title: "WebCross に作業を任せよう",
    footTitle: "Web でアクセスできれば、すべて自動化できます",
    footSubtitle: "独立したリアルブラウザー環境で日々の Web 業務を自動で完了",
  },
  ko: {
    title: "WebCross와 함께 일하세요",
    footTitle: "웹페이지에 접속할 수 있다면 무엇이든 자동화됩니다",
    footSubtitle: "독립된 실제 브라우저 환경에서 대부분의 웹 업무를 대신 처리합니다",
  },
};

type DownloadCopy = Messages["download"];
type PlatformCopy = DownloadCopy["platforms"][Platform];

type NavigatorWithUserAgentData = Navigator & {
  userAgentData?: {
    platform?: string;
  };
};

type Device = Platform | "ios" | "android";

function detectPlatform(mobile: boolean): Device | null {
  const override = new URLSearchParams(window.location.search).get("platform");
  if (override === "macos" || override === "windows") return override;
  if (override === "unknown") return null;

  const browserNavigator = navigator as NavigatorWithUserAgentData;
  const userAgentDataPlatform = browserNavigator.userAgentData?.platform ?? "";
  const legacyPlatform = navigator.platform ?? "";
  const platformHint = userAgentDataPlatform || legacyPlatform;

  if (mobile) {
    if (/android/i.test(navigator.userAgent)) return "android";
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) return "ios";
    if (legacyPlatform === "MacIntel" && navigator.maxTouchPoints > 1) return "ios";
  }
  if (/mac/i.test(platformHint)) return "macos";
  if (/win/i.test(platformHint)) return "windows";
  return null;
}

function sharedReleaseSize(releases: DesktopReleases): string {
  const sizes = Object.values(releases).map(({ size }) => size).filter(Boolean);
  return sizes.length > 0 && new Set(sizes).size === 1 ? sizes[0] : "";
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8.92-2.85-.9.04-1.98.6-2.61 1.34-.55.63-1.03 1.67-.9 2.71.99.08 2.01-.48 2.59-1.2" />
    </svg>
  );
}

function WindowsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M0 3.449 9.75 2.1v9.451H0m10.949-9.602L24 0v11.551H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.951-1.8" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4 20h16" />
    </svg>
  );
}

/** Content shared by the region-specific download entries. */
export type DownloadPresentationProps = {
  locale: Locale;
  copy: DownloadCopy;
  cases: readonly UserCase[];
  caseCategories: Messages["caseLibrary"]["categories"];
};

export function DownloadModern({
  locale,
  copy,
  releases: loadedReleases,
  pocket,
  summary,
  showPlatformVersions = false,
  cases,
  caseCategories,
}: DownloadPresentationProps & {
  releases: DesktopReleases | null;
  pocket?: { android: AndroidRelease | null | undefined };
  summary?: { version: string; label: string; badge?: string };
  showPlatformVersions?: boolean;
}) {
  const releases = loadedReleases ?? EMPTY_DESKTOP_RELEASES;
  const loading = loadedReleases === null;
  const [recommendedPlatform, setRecommendedPlatform] = useState<Device | null>(null);
  const [toastPlatform, setToastPlatform] = useState<Platform | null>(null);
  const [lastTrigger, setLastTrigger] = useState<HTMLButtonElement | null>(null);

  const mobile = Boolean(pocket);
  const mobileFirst = recommendedPlatform === "android" || recommendedPlatform === "ios";
  const packageSize = sharedReleaseSize(releases);
  const marqueeCopy = DOWNLOAD_MARQUEE_COPY[locale];
  const splitAt = Math.ceil(cases.length / 2);
  const rowOne = cases.slice(0, splitAt);
  const rowTwo = cases.slice(splitAt);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setRecommendedPlatform(detectPlatform(mobile));
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [mobile]);

  useEffect(() => {
    if (!toastPlatform) return;

    const timeoutId = window.setTimeout(() => {
      setToastPlatform(null);
      window.requestAnimationFrame(() => lastTrigger?.focus());
    }, 6000);

    return () => window.clearTimeout(timeoutId);
  }, [lastTrigger, toastPlatform]);

  useEffect(() => {
    if (!toastPlatform) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setToastPlatform(null);
      window.requestAnimationFrame(() => lastTrigger?.focus());
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lastTrigger, toastPlatform]);

  const handleDownload = (platform: Platform, event: MouseEvent<HTMLButtonElement>) => {
    const release = releases[platform];
    setLastTrigger(event.currentTarget);

    if (release.url) {
      window.location.assign(release.url);
      return;
    }

    setToastPlatform(platform);
  };

  const closeToast = () => {
    setToastPlatform(null);
    window.requestAnimationFrame(() => lastTrigger?.focus());
  };

  const android = pocket?.android;
  const pocketCards = pocket && (
    <>
      <h3 className="download-group-title">{copy.mobileLabel} · WebCross Pocket</h3>
      <div className="download-modern-platform-list">
        <PlatformCard
          platform="android"
          copy={{ name: "Android", download: copy.androidDownload, requirements: ["APK · ARM64"] }}
          size={android?.size ?? ""}
          version={android?.version ?? ""}
          loading={android === null}
          unavailable={android === undefined ? copy.downloadUnavailable : ""}
          recommended={recommendedPlatform === "android"}
          recommendation={copy.recommendation}
          href={android?.url}
          backup={android?.backup}
          backupLabel={copy.backupDownload}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M1 18a11 11 0 0 1 22 0H1Zm6-4a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm8 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z" />
            <path d="m5 4 3 5m11-5-3 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </PlatformCard>
        <PlatformCard
          platform="ios"
          copy={{ name: "iOS", download: "App Store ↗", requirements: ["iPhone · iPad"] }}
          size=""
          version=""
          loading={false}
          unavailable=""
          recommended={recommendedPlatform === "ios"}
          recommendation={copy.recommendation}
          href={CHINA_APP_STORE_URL}
        >
          <AppleIcon />
        </PlatformCard>
      </div>
    </>
  );

  return (
    <article className={`chapter download-page download-modern-page download-modern-page--${locale}`}>
      <section className="download-modern-hero" id="download-console" aria-labelledby="download-modern-title">
        <div className="download-modern-shell">
          <div className="download-modern-hero-grid">
            <div className="download-modern-hero-copy">
              <div className="download-modern-eyebrow">{mobile ? copy.clientLabel : copy.eyebrow}</div>
              <h1 className="download-modern-title" id="download-modern-title">
                {copy.titleLead}
                <span>{copy.titleAccent}</span>
              </h1>
              <p className="download-modern-lead">{mobile ? copy.pocketLead : copy.lead}</p>

              {summary ? (
                <div
                  className={`download-modern-beta${isStableRelease(summary.version) ? " is-stable" : ""}`}
                  role="note"
                  aria-label={summary.badge ? `${summary.label}: ${summary.badge}` : summary.label}
                >
                  <div className="download-modern-beta-main">
                    <span>{mobile && `${copy.desktopLabel} · `}{summary.label}</span>
                    {summary.badge ? <strong>{summary.badge}</strong> : null}
                  </div>
                  <div className="download-modern-beta-version">
                    <span>{summary.version}</span>
                    {packageSize ? <strong>{packageSize}</strong> : null}
                  </div>
                </div>
              ) : null}
            </div>

            <section className="download-modern-release" id="download-platforms" aria-labelledby="download-modern-platform-title">
              <div className="download-modern-panel-header">
                <div className="download-modern-panel-heading">
                  <span className="download-modern-overline">{copy.panelOverline}</span>
                  <h2 id="download-modern-platform-title">{copy.panelTitle}</h2>
                  <p>{copy.panelLead}</p>
                </div>
                {!mobile && <div className="download-modern-panel-meta">
                  <span>{copy.supportedLabel}</span>
                  <strong>{copy.supportedValue}</strong>
                </div>}
              </div>

              {mobileFirst && pocketCards}
              {mobile && <h3 className="download-group-title">{copy.desktopLabel}</h3>}
              <div className="download-modern-platform-list" aria-busy={loading}>
                <PlatformCard
                  platform="macos"
                  copy={copy.platforms.macos}
                  size={releases.macos.size}
                  version={showPlatformVersions ? releases.macos.version : ""}
                  stableLabel={copy.stableLabel}
                  loading={loading}
                  unavailable={!loading && !releases.macos.url ? copy.downloadUnavailable : ""}
                  recommended={recommendedPlatform === "macos"}
                  recommendation={copy.recommendation}
                  onDownload={handleDownload}
                >
                  <AppleIcon />
                </PlatformCard>
                <PlatformCard
                  platform="windows"
                  copy={copy.platforms.windows}
                  size={releases.windows.size}
                  version={showPlatformVersions ? releases.windows.version : ""}
                  stableLabel={copy.stableLabel}
                  loading={loading}
                  unavailable={!loading && !releases.windows.url ? copy.downloadUnavailable : ""}
                  recommended={recommendedPlatform === "windows"}
                  recommendation={copy.recommendation}
                  onDownload={handleDownload}
                >
                  <WindowsIcon />
                </PlatformCard>
              </div>
              {!mobileFirst && pocketCards}
            </section>
          </div>
        </div>
      </section>

      {/* Non-clickable light dual-row Use-Cases marquee band */}
      <section className="download-marquee-band is-light" aria-hidden="true">
        <div className="download-marquee-head">
          <h2>{marqueeCopy.title}</h2>
        </div>

        <div className="download-marquee-rows">
          <div className="download-marquee-viewport">
            <div className="download-marquee-track is-left">
              {[...rowOne, ...rowOne].map((item, index) => (
                <div
                  className="download-case-card"
                  data-category={item.category}
                  key={`r1-${item.slug}-${index}`}
                >
                  <div className="case-card-top">
                    <CaseIcon slug={item.slug} icon={item.icon} />
                    <span className="case-category">{caseCategories[item.category]}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="download-marquee-viewport">
            <div className="download-marquee-track is-right">
              {[...rowTwo, ...rowTwo].map((item, index) => (
                <div
                  className="download-case-card"
                  data-category={item.category}
                  key={`r2-${item.slug}-${index}`}
                >
                  <div className="case-card-top">
                    <CaseIcon slug={item.slug} icon={item.icon} />
                    <span className="case-category">{caseCategories[item.category]}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="download-marquee-statement">
          <strong>{marqueeCopy.footTitle}</strong>
          <p>{marqueeCopy.footSubtitle}</p>
        </div>
      </section>

      <section className="download-modern-faq" id="download-faq" aria-labelledby="download-modern-faq-title">
        <div className="download-modern-shell">
          <div className="faq-section">
            <div className="faq-rail">
              <h2 className="section-title faq-title" id="download-modern-faq-title">
                {copy.faqTitleLead}
                <em className="em-accent">{copy.faqTitleAccent}</em>
              </h2>
              <p className="section-subtitle faq-subtitle">{copy.faqIntro}</p>
            </div>

            <div className="faq-list">
              {copy.faq.map((item, index) => (
                <details className="faq-item" key={item.question} open={index === 0}>
                  <summary className="faq-q">
                    <span className="faq-num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="faq-q-text">{item.question}</span>
                    <span className="faq-mark" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                        <path d="M12 5v14" className="faq-mark-bar" />
                        <path d="M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <div className="faq-a">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div
        className={`download-modern-toast${toastPlatform ? " is-visible" : ""}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        hidden={!toastPlatform}
      >
        <div className="download-modern-toast-copy">
          <strong>{copy.toastTitle}</strong>
          <span>
            {copy.toastMessage.replace("%platform%", copy.platforms[toastPlatform ?? "macos"].name)}
          </span>
        </div>
        <button className="download-modern-toast-close" type="button" aria-label={copy.toastClose} onClick={closeToast}>
          ×
        </button>
      </div>
    </article>
  );
}

function PlatformCard({
  platform,
  copy,
  size,
  version,
  stableLabel,
  loading,
  unavailable,
  recommended,
  recommendation,
  onDownload,
  href,
  backup,
  backupLabel,
  children,
}: {
  platform: Device;
  copy: PlatformCopy;
  size: string;
  version: string;
  stableLabel?: string;
  loading: boolean;
  unavailable: string;
  recommended: boolean;
  recommendation: string;
  href?: string;
  backup?: string;
  backupLabel?: string;
  onDownload?: (platform: Platform, event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
}) {
  const stableVersion = isStableRelease(version);

  return (
    <article className={`download-modern-platform-card${recommended ? " is-recommended" : ""}`} data-platform-card={platform}>
      <div>
        <div className="download-modern-platform-badge-row">
          {recommended ? <span className="download-modern-recommendation">{recommendation}</span> : null}
        </div>
        <div className="download-modern-platform-head">
          <div className="download-modern-platform-name">
            <span className={`download-modern-platform-icon${platform === "windows" ? " windows" : ""}`} aria-hidden="true">
              {children}
            </span>
            <span>{copy.name}</span>
          </div>
        </div>
        <p className="download-modern-platform-copy">
          {copy.requirements.map((requirement) => (
            <span key={requirement}>{requirement}</span>
          ))}
          {stableVersion && stableLabel ? <span className="download-modern-stable-pill">{stableLabel}</span> : null}
          {version ? <span>{version}</span> : null}
          {size ? <span className="download-modern-platform-size">{size}</span> : null}
          {backup && <a className="download-backup" href={backup}>{backupLabel}</a>}
          {unavailable ? <span>{unavailable}</span> : null}
        </p>
      </div>
      <div className="download-modern-platform-actions">
        {href ? (
          <a className="download-modern-platform-download" href={href}>
            {platform === "android" && <DownloadIcon />}
            <span>{copy.download}</span>
          </a>
        ) : (
          <button
            className="download-modern-platform-download"
            type="button"
            aria-label={copy.download}
            disabled={loading || Boolean(unavailable)}
            onClick={(event) => {
              if (platform === "macos" || platform === "windows") onDownload?.(platform, event);
            }}
          >
            <DownloadIcon />
            <span>{copy.download}</span>
          </button>
        )}
      </div>
    </article>
  );
}
