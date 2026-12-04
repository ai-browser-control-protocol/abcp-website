"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { HomeCopy } from "@/content/home";

const TICK_MS = 160;
const CYCLE_TICKS = 90;
const ease = [0.22, 1, 0.36, 1] as const;

function ShieldIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 2.8 4 5.2v4.4c0 3.6 2.4 5.8 6 7.6 3.6-1.8 6-4 6-7.6V5.2Z" />
      <path d="m7.5 10 1.7 1.7 3.4-3.8" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4.5 3.8h3l1.3 3.5-1.8 1.3a9.2 9.2 0 0 0 4.4 4.4l1.3-1.8 3.5 1.3v3a1.5 1.5 0 0 1-1.6 1.5C8.1 16.5 3.5 11.9 3 5.4A1.5 1.5 0 0 1 4.5 3.8Z" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <rect x="2.8" y="5.5" width="10.2" height="9" rx="2" />
      <path d="m13 8.5 4.2-2.2v7.4L13 11.5Z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="7.2" />
      <path d="M10 9v4.2M10 6.6h.01" />
    </svg>
  );
}

export function SocialBentoScene({ copy }: { copy: HomeCopy }) {
  const scenario = copy.workflow.demo.scenarios.social;
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");
  const [tick, setTick] = useState(() => (reducedMotion ? 56 : 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0, rootMargin: "120px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const id = window.setInterval(() => {
      setTick((current) => (current + 1) % CYCLE_TICKS);
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [inView, reducedMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const leftCardY = useTransform(scrollYProgress, [0, 1], [reducedMotion ? 0 : 24, reducedMotion ? 0 : -20]);
  const rightStackY = useTransform(scrollYProgress, [0, 1], [reducedMotion ? 0 : 44, reducedMotion ? 0 : -28]);

  const scannedCount = Math.min(scenario.capture.comments.length, Math.max(2, Math.floor(tick / 8) + 2));
  const activeThreadIndex = tick >= 48 ? 1 : 0;
  const activeThread = scenario.dm.threads[activeThreadIndex];
  const dmSent = tick >= 14;

  return (
    <section className="scene-band scene-social-bento" id="workflow-social" ref={sectionRef}>
      <div className="scene-inner social-bento-layout">
        {/* Clean Sticky Left Column — No redundant 3-step switcher rail */}
        <div className="social-bento-aside">
          <motion.div
            className="editorial-heading is-left"
            initial={reducedMotion ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease }}
          >
            <span className="editorial-accent-word">Instagram</span>
            <h2>{scenario.sectionTitle}</h2>
            <p>{scenario.sectionSubtitle}</p>
          </motion.div>

          <div className="social-agent-summary">
            <ul className="social-clean-points">
              {scenario.steps.map((step, idx) => (
                <li key={step.title}>
                  <span>0{idx + 1}</span>
                  <strong>{step.title}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right 2/3 Column: Unified 3-Card Asymmetric Bento (Post Scan + Drafts + Authentic Instagram Web Direct) */}
        <div className="social-bento-grid">
          {/* Bento Card 0: Tall Hero IG Post + Live Comment Scan */}
          <motion.article className="ig-bento-card is-post" style={{ y: leftCardY }}>
            <div className="ig-bento-photo-wrap">
              <Image src="/demo/mug-lifestyle.webp" alt="" fill sizes="(max-width: 900px) 100vw, 440px" unoptimized />
              <div className="ig-bento-scrim" />

              <div className="ig-bento-topbar">
                <span className="ig-bento-ring">
                  <b>H</b>
                </span>
                <div>
                  <strong>
                    harbor.studio <i className="ig-verified-dot">✓</i>
                  </strong>
                  <small>{scenario.capture.postStats}</small>
                </div>
                <span className="ig-bento-live-pill">{scenario.steps[0].title}</span>
              </div>

              <div className="ig-bento-floating-comments">
                {scenario.capture.comments.slice(0, 3).map((comment, idx) => {
                  const scanned = idx < scannedCount;
                  return (
                    <motion.div
                      key={comment.handle}
                      className={`ig-float-comment${scanned && comment.isInquiry ? " is-inquiry" : ""}${scanned && !comment.isInquiry ? " is-skip" : ""}`}
                      initial={false}
                      animate={{ opacity: scanned ? 1 : 0.55, y: scanned ? 0 : 4 }}
                      transition={{ duration: 0.35 }}
                    >
                      <header>
                        <strong>{comment.handle}</strong>
                        <span className={comment.isInquiry ? "is-inquiry" : "is-skip"}>
                          {comment.isInquiry ? comment.intentTag : scenario.capture.skipTag}
                        </span>
                      </header>
                      <p>{comment.text}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.article>

          {/* Right Stacked Pair */}
          <motion.div className="social-bento-stack" style={{ y: rightStackY }}>
            {/* Bento Card 1: AI Reply Drafts + Human Safety Guardrail */}
            <article className="ig-bento-card is-drafts">
              <div className="ig-bento-card-head">
                <div>
                  <small>{scenario.drafts.headerEyebrow}</small>
                  <h3>{scenario.drafts.title}</h3>
                </div>
                <span className="ig-bento-status is-ready">
                  {tick >= 32 ? scenario.drafts.approvedBadge : scenario.drafts.draftBadge}
                </span>
              </div>

              <div className="ig-bento-draft-items">
                {scenario.drafts.items.slice(0, 2).map((item) => (
                  <div className="ig-bento-draft-row" key={item.handle}>
                    <div className="ig-bento-draft-meta">
                      <strong>{item.handle}</strong>
                      <span>{item.intent}</span>
                    </div>
                    <p>{item.draftReply}</p>
                  </div>
                ))}
              </div>

              <div className="ig-bento-guardrail">
                <ShieldIcon />
                <span>
                  <strong>{scenario.drafts.guardLabel}</strong> · {scenario.drafts.guardNote}
                </span>
              </div>
            </article>

            {/* Bento Card 2: High-Fidelity Instagram Web Direct UI (matching user's real screenshot!) */}
            <article className="ig-bento-card is-real-dm">
              <div className="ig-real-dm-shell">
                {/* Left Authentic Instagram Direct Inbox Pane */}
                <div className="ig-real-dm-sidebar" aria-hidden="true">
                  <div className="ig-real-dm-account">
                    <strong>harbor.studio</strong>
                    <span>⌄</span>
                    <i>✎</i>
                  </div>
                  <div className="ig-real-dm-tabs">
                    <span className="is-active">主要</span>
                    <span>一般</span>
                    <span>陌生消息</span>
                  </div>
                  <div className="ig-real-dm-search">⌕ 搜索</div>

                  <div className="ig-real-dm-threads">
                    {scenario.dm.threads.map((thread, idx) => (
                      <div
                        key={thread.handle}
                        className={`ig-real-thread-row${idx === activeThreadIndex ? " is-active" : ""}`}
                      >
                        <span className={`ig-real-avatar is-tone-${idx}`}>{thread.name.slice(0, 1)}</span>
                        <div>
                          <strong>
                            {thread.name}
                            {idx === 0 && <i className="ig-verified-dot">✓</i>}
                          </strong>
                          <small>{thread.tag}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Authentic Instagram Direct Chat Pane */}
                <div className="ig-real-dm-chat">
                  <div className="ig-real-chat-head">
                    <span className={`ig-real-avatar is-sm is-tone-${activeThreadIndex}`}>
                      {activeThread.name.slice(0, 1)}
                    </span>
                    <div className="ig-real-chat-user">
                      <strong>{activeThread.name}</strong>
                      <small>{activeThread.handle.replace(/^@/, "")}</small>
                    </div>
                    <div className="ig-real-chat-icons" aria-hidden="true">
                      <PhoneIcon />
                      <VideoIcon />
                      <InfoIcon />
                    </div>
                  </div>

                  <div className="ig-real-chat-body">
                    {/* Both threads are stacked in the same grid cell so the card
                        height always equals the taller thread and never jumps
                        when the active conversation switches. */}
                    {scenario.dm.threads.map((thread, idx) => (
                      <div
                        key={thread.handle}
                        className={`ig-real-chat-thread${idx === activeThreadIndex ? " is-active" : ""}`}
                        aria-hidden={idx !== activeThreadIndex}
                      >
                        {/* Quoted Comment / Reply Reference (lavender-indigo IG Web reply bubble) */}
                        <div className="ig-real-reply-ref">
                          <small>{thread.name} · {scenario.dm.linkedContextLabel}</small>
                          <span className="ig-real-quote-pill">
                            {thread.linkedComment.replace(/^[“"]|[”"]$/g, "")}
                          </span>
                        </div>

                        {/* Inbound gray bubble with small circular sender avatar */}
                        <div className="ig-real-msg-row is-in">
                          <span className={`ig-real-avatar is-xs is-tone-${idx}`}>
                            {thread.name.slice(0, 1)}
                          </span>
                          <div className="ig-real-bubble is-in">{thread.inboundMessage}</div>
                        </div>

                        <div className="ig-real-time">今天 14:15</div>

                        {/* Outbound authentic IG Web royal-indigo blue bubble */}
                        <div className={`ig-real-msg-row is-out${idx === activeThreadIndex && !dmSent ? " is-pending" : ""}`}>
                          <div className="ig-real-bubble is-out">
                            {thread.replyMessage}
                            <span className="ig-real-react" aria-hidden="true">✨</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Authentic Rounded IG Web Bottom Input Pill */}
                  <div className="ig-real-input-bar" aria-hidden="true">
                    <span className="ig-real-emoji">☺</span>
                    <span className="ig-real-placeholder">发消息...</span>
                    <span className="ig-real-input-icons">🎤 🖼 ♡</span>
                  </div>
                </div>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
