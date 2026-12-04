"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { HomeCopy } from "@/content/home";
import "./account-isolation.css";

const BEAT_COUNT = 4;
const BEAT_MS = 2400;
const motionQuery = "(prefers-reduced-motion: reduce)";
const ease = [0.22, 1, 0.36, 1] as const;

function subscribeMotionPreference(notify: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3 8 3.1 4.2L13 3.8" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect x="3.2" y="7.2" width="9.6" height="6.3" rx="1.6" />
      <path d="M5.4 7.2V5.3a2.6 2.6 0 0 1 5.2 0v1.9" />
    </svg>
  );
}

function ShieldAlertIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2.2 3 4.3v3.5c0 3 2 4.8 5 6.2 3-1.4 5-3.2 5-6.2V4.3Z" />
      <path d="M8 5.8v2.7M8 10.6h.01" />
    </svg>
  );
}

export function AccountIsolation({ copy }: { copy: HomeCopy }) {
  const reduceMotion = useSyncExternalStore(
    subscribeMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [beat, setBeat] = useState(0);
  const [hoveredBeat, setHoveredBeat] = useState<number | null>(null);

  const content = copy.background;
  const stage = content.stage;
  const titleWithCount = content.title.match(/^(.*?)(\d+\+.*)$/u);

  const activeBeat = reduceMotion ? 3 : hoveredBeat ?? beat;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: [0, 0.12] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduceMotion || hoveredBeat !== null) return;
    const timer = window.setTimeout(() => {
      setBeat((current) => (current + 1) % BEAT_COUNT);
    }, BEAT_MS);
    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion, hoveredBeat, beat]);

  return (
    <section
      className="scene-band home-section accounts-section"
      id="background"
      ref={sectionRef}
      aria-labelledby="accounts-title"
    >
      <div className="scene-inner">
        <header className="editorial-heading is-split accounts-editorial-head">
          <div>
            <span className="editorial-accent-word">Multi-Account</span>
            <h2 id="accounts-title">
              {titleWithCount ? (
                <>
                  {titleWithCount[1]}
                  <span className="accounts-count">{titleWithCount[2]}</span>
                </>
              ) : (
                content.title
              )}
            </h2>
          </div>
          <p>{content.description}</p>
        </header>

        <div className="accounts-matchup">
        <div className="accounts-grid">
          {/* Left lane: AI Agent + ordinary browser (single session, serial bottleneck) */}
          <article className="accounts-card is-ordinary">
            <header className="accounts-card-head">
              <svg className="accounts-mark" viewBox="0 0 32 28" aria-hidden="true">
                <rect x="2.5" y="3" width="27" height="22" rx="3" />
                <path d="M3 9.5h26M7 6.5h1m3 0h1M13 13.5l1.4 7 2-2.4 2.8-.8z" />
              </svg>
              <span className="accounts-name">{content.ordinaryTitle}</span>
              <span className="accounts-scope">{content.ordinaryScope}</span>
            </header>

            <div className="ai-stage ai-stage-ordinary" aria-hidden="true">
              <div className="ai-stage-bar">
                <span className="ai-stage-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ai-stage-title">{stage.ordinaryChrome}</span>
                <span className={`ai-lock-chip${activeBeat === 1 ? " is-warn" : ""}`}>
                  <LockIcon />
                  {stage.ordinaryBadge}
                </span>
              </div>

              <div className="ai-ordinary-body">
                {activeBeat === 1 ? (
                  <motion.div
                    className="ai-interrupt-card"
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease }}
                  >
                    <span className="ai-interrupt-icon">
                      <ShieldAlertIcon />
                    </span>
                    <div>
                      <strong>{stage.ordinaryInterruptTitle}</strong>
                      <small>{stage.ordinaryInterruptNote}</small>
                    </div>
                  </motion.div>
                ) : (
                  <div className="ai-single-session">
                    <div className="ai-single-head">
                      <span className="ai-single-dot" />
                      <strong>{stage.profiles[0].name}</strong>
                      <small>{stage.profiles[0].account}</small>
                      <span className="ai-single-tag">
                        {activeBeat === 3 ? stage.ordinarySingleOnly : stage.profiles[0].regionIp}
                      </span>
                    </div>
                    <div className="ai-progress-track">
                      <motion.span
                        className="ai-progress-fill is-ordinary"
                        animate={{ width: activeBeat >= 2 ? (activeBeat === 3 ? "100%" : "62%") : "24%" }}
                        transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
                      />
                    </div>
                  </div>
                )}

                <div className="ai-queue-panel">
                  <div className="ai-queue-label">{stage.ordinaryQueueLabel}</div>
                  <div className="ai-queue-rows">
                    {stage.profiles.slice(1).map((profile) => (
                      <div className="ai-queue-row" key={profile.name}>
                        <span className="ai-queue-muted-dot" />
                        <strong>{profile.name}</strong>
                        <small>{profile.task}</small>
                        <span className="ai-queue-badge">{stage.ordinaryBlockedBadge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <ul className="accounts-points" onMouseLeave={() => setHoveredBeat(null)}>
              {content.comparisonRows.map((row, index) => (
                <li
                  key={row.ordinary}
                  className={activeBeat === index ? "is-active" : ""}
                  onMouseEnter={() => setHoveredBeat(index)}
                >
                  <span className="accounts-point">{row.ordinary}</span>
                </li>
              ))}
            </ul>
          </article>

          <span className="accounts-vs" aria-hidden="true">
            VS
          </span>

          {/* Right lane: WebCross AI Agent (100+ isolated pool, parallel execution) */}
          <article className="accounts-card is-webcross">
            <header className="accounts-card-head">
              <Image className="accounts-mark" src="/brand/webcross-icon.webp" alt="" width={52} height={38} />
              <span className="accounts-name">{content.webcrossTitle}</span>
              <span className="accounts-scope">{content.webcrossScope}</span>
            </header>

            <div className="ai-stage ai-stage-webcross" aria-hidden="true">
              <div className="ai-wc-top">
                <div className="ai-wc-hub">
                  <Image src="/brand/webcross-icon.webp" alt="" width={20} height={15} />
                  <strong>WebCross AI</strong>
                  <span className="ai-pool-badge">{stage.webcrossPoolBadge}</span>
                </div>
                <span className="ai-beat-caption" key={activeBeat}>
                  {stage.beatCaptions[activeBeat]}
                </span>
              </div>

              <div className={`ai-dispatch-lines beat-${activeBeat}`}>
                <span />
                <span />
                <span />
              </div>

              <div className="ai-pods-grid">
                {stage.profiles.map((profile, index) => (
                  <div
                    className={`ai-pod${activeBeat === 1 ? " is-identity" : ""}${activeBeat === 2 ? " is-running" : ""}${activeBeat === 3 ? " is-done" : ""}`}
                    key={profile.name}
                  >
                    <div className="ai-pod-head">
                      <span className="ai-pod-live" />
                      <strong>{profile.name}</strong>
                    </div>

                    <div className="ai-pod-meta">
                      <span>{profile.regionIp}</span>
                      <span>{profile.fingerprint}</span>
                    </div>

                    <p className="ai-pod-task">{profile.task}</p>

                    <div className="ai-pod-foot">
                      {activeBeat === 3 ? (
                        <motion.span
                          className="ai-pod-result"
                          initial={false}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.25, delay: reduceMotion ? 0 : index * 0.08, ease }}
                        >
                          <CheckIcon />
                          {profile.result}
                        </motion.span>
                      ) : activeBeat === 1 ? (
                        <span className="ai-pod-synced">{stage.webcrossSyncedBadge}</span>
                      ) : (
                        <div className="ai-progress-track">
                          <motion.span
                            className="ai-progress-fill is-webcross"
                            animate={{ width: activeBeat >= 2 ? "86%" : "28%" }}
                            transition={{
                              duration: reduceMotion ? 0 : 0.75,
                              delay: reduceMotion ? 0 : index * 0.09,
                              ease,
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <ul className="accounts-points" onMouseLeave={() => setHoveredBeat(null)}>
              {content.comparisonRows.map((row, index) => (
                <li
                  key={row.webcross}
                  className={activeBeat === index ? "is-active" : ""}
                  onMouseEnter={() => setHoveredBeat(index)}
                >
                  <span className="accounts-point">
                    <span className="accounts-check" aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span>{row.webcross}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
        </div>
      </div>
    </section>
  );
}
