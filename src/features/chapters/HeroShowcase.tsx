"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { chapterPath } from "@/content/chapters";
import type { HeroPreviewCard, HomeCopy } from "@/content/home";
import type { Locale } from "@/content/types";
import { Link, useRouter } from "@/i18n/navigation";
import "./hero-showcase.css";

const CLOSE_PILL_LABEL: Record<Locale, string> = {
  zh: "关闭悬浮输入框",
  en: "Close floating prompt bar",
  ja: "入力バーを閉じる",
  ko: "플로팅 입력창 닫기",
};

const HERO_PUBLISH_PLATFORMS = [
  { id: "facebook", label: "Facebook", src: "/brand/platforms/facebook.svg" },
  { id: "x", label: "X", src: "/brand/platforms/x.svg" },
  { id: "instagram", label: "Instagram", src: "/brand/platforms/instagram.svg" },
  { id: "threads", label: "Threads", src: "/brand/platforms/threads.svg" },
  { id: "pinterest", label: "Pinterest", src: "/brand/platforms/pinterest.svg" },
] as const;

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 3v9m-3-3 3 3 3-3M4 15v2h12v-2" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11m-4-4 4 4-4 4" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6 14 14 6M8 6h6v6" />
    </svg>
  );
}

function HeroCardVisual({ id }: { id: HeroPreviewCard["id"] }) {
  if (id === "listing") {
    return (
      <div className="hero-card-visual is-listing" aria-hidden="true">
        <div className="hero-mini-amz-bar">
          <b>amazon</b>
          <span>Seller Central · UK</span>
        </div>
        <div className="hero-mini-amz-body">
          <div className="hero-mini-thumb">
            <Image src="/demo/mug-packshot.webp" alt="" fill sizes="120px" unoptimized />
          </div>
          <div className="hero-mini-meta">
            <span className="hero-mini-pill is-green">6/6 Images</span>
            <strong>Harbor 500ml Mug</strong>
            <small>$29.00 · FBA US → UK</small>
          </div>
        </div>
        <div className="hero-mini-amz-rows">
          <span>
            <i className="is-ok" /> HRB-BOTTLE-750 · £32.00
          </span>
          <span>
            <i className="is-run" /> HRB-CARAFE-1000 · Uploading
          </span>
        </div>
      </div>
    );
  }

  if (id === "social") {
    return (
      <div className="hero-card-visual is-social" aria-hidden="true">
        <Image className="hero-card-bg-photo" src="/demo/mug-lifestyle.webp" alt="" fill sizes="280px" unoptimized />
        <div className="hero-card-scrim" />
        <div className="hero-mini-ig-chip">
          <span className="hero-mini-ig-dot">IG</span>
          <span>@harbor.studio</span>
        </div>
        <div className="hero-mini-ig-bubbles">
          <div className="hero-mini-bubble is-inquiry">
            <b>BUYER INQUIRY</b>
            <span>“UK store in stock? Link?”</span>
          </div>
          <div className="hero-mini-bubble is-dm">
            <span>DM Reply Sent → harbor.shop/uk</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "seedance") {
    return (
      <div className="hero-card-visual is-seedance" aria-hidden="true">
        <div className="hero-mini-sd-grid">
          <div className="hero-mini-sd-img">
            <Image src="/demo/bottle-outdoor.webp" alt="" fill sizes="160px" unoptimized />
            <span className="hero-mini-sd-ok">✓ Approved</span>
          </div>
          <div className="hero-mini-sd-img">
            <Image src="/demo/mug-steam.webp" alt="" fill sizes="160px" unoptimized />
            <span className="hero-mini-sd-tag">VIDEO · 5s</span>
          </div>
        </div>
        <div className="hero-mini-sd-prompt">
          <Image src="/brand/platforms/dreamina.svg" alt="" width={14} height={14} unoptimized />
          <span>Seedance2.5 · 3 renders → Human Gate</span>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-card-visual is-publish" aria-hidden="true">
      <div className="hero-mini-pub-top">
        <div className="hero-mini-pub-thumb">
          <Image src="/demo/bottle-studio.webp" alt="" fill sizes="96px" unoptimized />
        </div>
        <div className="hero-mini-pub-copy">
          <b>AI COPY ENGINE</b>
          <strong>Title · Body · #Tags</strong>
          <small>5 channels synced</small>
        </div>
      </div>
      <div className="hero-mini-pub-rails">
        {HERO_PUBLISH_PLATFORMS.map((platform) => (
          <span
            key={platform.id}
            className={`hero-mini-pub-icon is-${platform.id}`}
            title={platform.label}
          >
            <Image src={platform.src} alt="" width={16} height={16} unoptimized />
          </span>
        ))}
      </div>
    </div>
  );
}

const FAN_PRESETS = [
  { rotate: -4.6, y: 54, x: -6 },
  { rotate: 1.8, y: 34, x: -2 },
  { rotate: -2, y: 40, x: 2 },
  { rotate: 4.5, y: 56, x: 6 },
] as const;

function HeroTiltedCard({
  card,
  index,
  scrollProgress,
  reducedMotion,
}: {
  card: HeroPreviewCard;
  index: number;
  scrollProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const preset = FAN_PRESETS[index];
  const rotate = useTransform(scrollProgress, [0, 0.55], [reducedMotion ? 0 : preset.rotate, 0]);
  const y = useTransform(scrollProgress, [0, 0.55], [reducedMotion ? 0 : preset.y, 0]);
  const x = useTransform(scrollProgress, [0, 0.55], [reducedMotion ? 0 : preset.x, 0]);

  const handleJump = () => {
    const target = document.getElementById(card.targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <motion.button
      type="button"
      className={`hero-fan-card is-${card.id}`}
      style={{ rotate, y, x }}
      whileHover={reducedMotion ? undefined : { y: -10, rotate: 0, scale: 1.025 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      onClick={handleJump}
    >
      <div className="hero-fan-card-head">
        <span className="hero-fan-badge">{card.badge}</span>
        <span className="hero-fan-cta">
          {card.ctaLabel}
          <ArrowUpRight />
        </span>
      </div>
      <HeroCardVisual id={card.id} />
      <div className="hero-fan-card-foot">
        <strong>{card.title}</strong>
        <small>
          <i aria-hidden="true" />
          {card.liveStatus}
        </small>
      </div>
    </motion.button>
  );
}

export function HeroShowcase({ copy }: { copy: HomeCopy; locale?: Locale }) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const copyY = useTransform(scrollYProgress, [0, 0.72], [0, reducedMotion ? 0 : -44]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.68], [1, reducedMotion ? 1 : 0.28]);

  const handleCtaPointerMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty("--mx", `${px.toFixed(1)}%`);
    event.currentTarget.style.setProperty("--my", `${py.toFixed(1)}%`);
  };

  return (
    <section className="hero-v3" ref={heroRef}>
      <motion.div className="hero-v3-copy" style={{ y: copyY, opacity: copyOpacity }}>
        <motion.p
          className="hero-v3-kicker"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-v3-kicker-dot" aria-hidden="true" />
          {copy.hero.tagline}
        </motion.p>

        <motion.h1
          className="hero-v3-brand-giant"
          initial={reducedMotion ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.72, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          WebCross
        </motion.h1>

        <motion.p
          className="hero-v3-thesis"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>{copy.hero.titleA}</span>
          <span className="hero-v3-line-accent">
            <mark className="hero-v3-highlight">{copy.hero.titleB}</mark>
            <i className="hero-v3-caret" aria-hidden="true" />
          </span>
        </motion.p>

        <motion.div
          className="hero-v3-actions"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            className="primary-button hero-v3-primary"
            href={chapterPath("download")}
            onMouseMove={handleCtaPointerMove}
          >
            <span className="hero-cta-beam" aria-hidden="true" />
            <span className="hero-cta-sheen" aria-hidden="true" />
            <span className="hero-cta-sparks" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="hero-cta-content">
              <span className="hero-cta-icon">
                <DownloadIcon />
              </span>
              <span>{copy.common.download}</span>
            </span>
          </Link>
          <Link className="secondary-button hero-v3-secondary" href={chapterPath("guide")}>
            {copy.common.guide}
            <Arrow />
          </Link>
        </motion.div>
      </motion.div>

      <div className="hero-fan-wrap">
        <div className="hero-fan-grid">
          {copy.hero.previewCards.map((card, index) => (
            <HeroTiltedCard
              key={card.id}
              card={card}
              index={index}
              scrollProgress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Floating Conversion Command Pill:
 * - Appears once the user scrolls into the Seedance2.5 cinema band (#workflow-seedance)
 *   and remains floating all the way to the bottom of the page.
 * - Auto-inverts to dark frosted glass inside the dark Seedance cinema band and
 *   switches cleanly to light frosted glass across all subsequent light bands.
 * - Also syncs the sticky TopNav dark theme while Seedance cinema passes behind it.
 * - Submitting or clicking the orange ↑ button guides the visitor to the download page.
 */
export function FloatingCommandPill({ copy, locale = "zh" }: { copy: HomeCopy; locale?: Locale }) {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [idea, setIdea] = useState("");

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const seedanceEl = document.getElementById("workflow-seedance");

      if (!seedanceEl) {
        setVisible(false);
        setIsDark(false);
        delete document.documentElement.dataset.homeTheme;
        return;
      }

      const sRect = seedanceEl.getBoundingClientRect();
      const darkBands = Array.from(
        document.querySelectorAll<HTMLElement>(".cinema-dark-stage, .is-dark-ecosystem, .site-footer"),
      );
      const navInDark = darkBands.some((band) => {
        const r = band.getBoundingClientRect();
        return r.top <= 68 && r.bottom >= 68;
      });
      const pillInDark = darkBands.some((band) => {
        const r = band.getBoundingClientRect();
        return r.top <= vh - 54 && r.bottom >= vh - 24;
      });

      // Sticky TopNav dark sync while any dark theater passes underneath top header
      if (navInDark) {
        document.documentElement.dataset.homeTheme = "dark";
      } else {
        delete document.documentElement.dataset.homeTheme;
      }

      // Show pill from Seedance band all the way through the bottom of the page
      setVisible(sRect.top <= vh * 0.78);

      // Pill dark mode while any dark theater sits behind the bottom dock
      setIsDark(pillInDark);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      delete document.documentElement.dataset.homeTheme;
    };
  }, []);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    router.push(chapterPath("download"));
  };

  if (dismissed) return null;

  const cmd = copy.workflow.demo.floatingCmd;

  return (
    <div className={`floating-cmd-dock${visible ? " is-visible" : ""}${isDark ? " is-dark" : ""}`}>
      <form className="floating-cmd-pill" onSubmit={handleSubmit}>
        <span className="floating-cmd-brand" aria-hidden="true">
          <Image src="/brand/webcross-icon.webp" alt="" width={22} height={17} unoptimized />
        </span>
        <input
          type="text"
          className="floating-cmd-input"
          value={idea}
          onChange={(event) => setIdea(event.target.value)}
          placeholder={cmd.placeholder}
          aria-label={cmd.placeholder}
        />
        <button
          type="submit"
          className="floating-cmd-send"
          title={cmd.nextHint}
          aria-label={cmd.nextHint}
        >
          ↑
        </button>
      </form>
      <button
        type="button"
        className="floating-cmd-close"
        onClick={() => setDismissed(true)}
        title={CLOSE_PILL_LABEL[locale]}
        aria-label={CLOSE_PILL_LABEL[locale]}
      >
        <CloseIcon />
      </button>
    </div>
  );
}
