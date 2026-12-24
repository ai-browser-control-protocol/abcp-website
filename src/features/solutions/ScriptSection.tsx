/**
 * Section 07 — Workflows.
 *
 * Three-state interactive card modeled after the homepage Workbench workflow
 * card: starts collapsed as a compact actionable card ("让 AI 运行"), smoothly
 * expands into a minimal 4-step action flow with live progression, and flips
 * in 3D via "查看代码" to reveal the real underlying WebCross Workflow script.
 */
"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import type { SolutionsCopy } from "@/content/solutions";
import "./script-section.css";

type ScriptCopy = SolutionsCopy["script"];

const STEP_COUNT = 4;
const STEP_ADVANCE_MS = 820;
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotionPreference(notify: () => void) {
  const media = window.matchMedia(MOTION_QUERY);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function getMotionSnapshot() {
  return window.matchMedia(MOTION_QUERY).matches;
}

function getServerMotionSnapshot() {
  return false;
}

/** One syntax-coloured token; keeps the mock code readable without a highlighter. */
function Tok({ kind, children }: { kind: "com" | "kw" | "fn" | "str" | "prop" | "num" | "op" | "plain"; children: ReactNode }) {
  return <span className={`scr-tok scr-tok--${kind}`}>{children}</span>;
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 10 4 4 8-9" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor" stroke="none" aria-hidden="true">
      <path d="M4 2.75v10.5L13 8 4 2.75Z" />
    </svg>
  );
}

function ReplayIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8a5 5 0 1 0 1.46-3.54L3 6" />
      <path d="M3 2.75V6h3.25" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5.5 4.5-3 3.5 3 3.5" />
      <path d="m10.5 4.5 3 3.5-3 3.5" />
    </svg>
  );
}

function FlowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 5.5h10M10 3l2.5 2.5L10 8" />
      <path d="M13.5 10.5h-10M6 8l-2.5 2.5L6 13" />
    </svg>
  );
}

function CodeLines() {
  return (
    <pre className="scr-code" aria-label="WebCross workflow script example" tabIndex={0}>
      <code>
        <span className="scr-code-line" data-phase="save">
          <span className="scr-ln">1</span>
          <Tok kind="com">{"// post-to-x/src/main.js · workflow.json: entry \"src/main.js\""}</Tok>
        </span>
        <span className="scr-code-line" data-phase="save">
          <span className="scr-ln">2</span>
          <Tok kind="kw">export default async function</Tok> <Tok kind="fn">main</Tok>
          <Tok kind="plain">(api, input) {"{"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="save">
          <span className="scr-ln">3</span>
          <Tok kind="plain">  </Tok><Tok kind="kw">const</Tok><Tok kind="plain"> {"{ "}</Tok><Tok kind="prop">pageId</Tok><Tok kind="plain">{" } = api."}</Tok><Tok kind="prop">context</Tok><Tok kind="plain">;</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">4</span>
          <Tok kind="plain">  </Tok><Tok kind="kw">await</Tok><Tok kind="plain"> api.</Tok><Tok kind="fn">waitFor</Tok><Tok kind="plain">(</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">5</span>
          <Tok kind="plain">    {"{ pageId, "}</Tok><Tok kind="prop">events</Tok><Tok kind="plain">{": ["}</Tok><Tok kind="str">&quot;Page.loaded&quot;</Tok><Tok kind="plain">{"], "}</Tok><Tok kind="prop">timeoutMs</Tok><Tok kind="plain">{": "}</Tok><Tok kind="num">30_000</Tok><Tok kind="plain">{" },"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">6</span>
          <Tok kind="plain">{"    () "}</Tok><Tok kind="op">=&gt;</Tok><Tok kind="plain">{" api."}</Tok><Tok kind="prop">actions</Tok><Tok kind="plain">.Page.</Tok><Tok kind="fn">navigate</Tok><Tok kind="plain">({"{"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">7</span>
          <Tok kind="plain">{"      pageId, "}</Tok><Tok kind="prop">url</Tok><Tok kind="plain">{": "}</Tok><Tok kind="str">&quot;https://x.com/compose/post&quot;</Tok><Tok kind="plain">{", "}</Tok><Tok kind="prop">purpose</Tok><Tok kind="plain">{": "}</Tok><Tok kind="str">&quot;Open composer&quot;</Tok><Tok kind="plain">,</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">8</span>
          <Tok kind="plain">{"    }),"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">9</span>
          <Tok kind="plain">{"  );"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">10</span>
          <Tok kind="plain">  </Tok><Tok kind="kw">await</Tok><Tok kind="plain"> api.</Tok><Tok kind="prop">actions</Tok><Tok kind="plain">.Input.</Tok><Tok kind="fn">type</Tok><Tok kind="plain">({"{"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">11</span>
          <Tok kind="plain">{"    pageId, "}</Tok><Tok kind="prop">selector</Tok><Tok kind="plain">{": "}</Tok><Tok kind="str">&apos;[data-testid=&quot;tweetTextarea_0&quot;]&apos;</Tok><Tok kind="plain">,</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">12</span>
          <Tok kind="plain">{"    "}</Tok><Tok kind="prop">text</Tok><Tok kind="plain">{": input."}</Tok><Tok kind="prop">text</Tok><Tok kind="plain">{", "}</Tok><Tok kind="prop">purpose</Tok><Tok kind="plain">{": "}</Tok><Tok kind="str">&quot;Fill post draft&quot;</Tok><Tok kind="plain">,</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">13</span>
          <Tok kind="plain">{"  });"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">14</span>
          <Tok kind="plain">  </Tok><Tok kind="kw">await</Tok><Tok kind="plain"> api.</Tok><Tok kind="prop">actions</Tok><Tok kind="plain">.Input.</Tok><Tok kind="fn">click</Tok><Tok kind="plain">({"{"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">15</span>
          <Tok kind="plain">{"    pageId, "}</Tok><Tok kind="prop">selector</Tok><Tok kind="plain">{": "}</Tok><Tok kind="str">&apos;[data-testid=&quot;tweetButton&quot;]&apos;</Tok><Tok kind="plain">,</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">16</span>
          <Tok kind="plain">{"    "}</Tok><Tok kind="prop">purpose</Tok><Tok kind="plain">{": "}</Tok><Tok kind="str">&quot;Publish post&quot;</Tok><Tok kind="plain">,</Tok>
        </span>
        <span className="scr-code-line" data-phase="run">
          <span className="scr-ln">17</span>
          <Tok kind="plain">{"  });"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="chain">
          <span className="scr-ln">18</span>
          <Tok kind="plain">  </Tok><Tok kind="kw">const</Tok><Tok kind="plain"> res </Tok><Tok kind="op">=</Tok><Tok kind="plain"> </Tok><Tok kind="kw">await</Tok><Tok kind="plain"> api.</Tok><Tok kind="prop">actions</Tok><Tok kind="plain">.DOM.</Tok><Tok kind="fn">getDetails</Tok><Tok kind="plain">({"{"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="chain">
          <span className="scr-ln">19</span>
          <Tok kind="plain">{"    pageId, "}</Tok><Tok kind="prop">query</Tok><Tok kind="plain">{": { "}</Tok><Tok kind="prop">view</Tok><Tok kind="plain">{": "}</Tok><Tok kind="str">&quot;text&quot;</Tok><Tok kind="plain">{", "}</Tok><Tok kind="prop">targets</Tok><Tok kind="plain">{": [{ "}</Tok><Tok kind="prop">selector</Tok><Tok kind="plain">{": "}</Tok><Tok kind="str">&quot;article&quot;</Tok><Tok kind="plain">{" }] },"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="chain">
          <span className="scr-ln">20</span>
          <Tok kind="plain">{"    "}</Tok><Tok kind="prop">purpose</Tok><Tok kind="plain">{": "}</Tok><Tok kind="str">&quot;Read published post&quot;</Tok><Tok kind="plain">,</Tok>
        </span>
        <span className="scr-code-line" data-phase="chain">
          <span className="scr-ln">21</span>
          <Tok kind="plain">{"  });"}</Tok>
        </span>
        <span className="scr-code-line" data-phase="chain">
          <span className="scr-ln">22</span>
          <Tok kind="plain">  </Tok><Tok kind="kw">return</Tok><Tok kind="plain">{" { "}</Tok><Tok kind="prop">post</Tok><Tok kind="plain">{": res."}</Tok><Tok kind="prop">details</Tok><Tok kind="plain">{"[0]?.value ?? "}</Tok><Tok kind="kw">null</Tok><Tok kind="plain">{" };"}</Tok>
        </span>
        <span className="scr-code-line">
          <span className="scr-ln">23</span>
          <Tok kind="plain">{"}"}</Tok>
        </span>
      </code>
    </pre>
  );
}

function FlipCard({
  copy,
  expanded,
  showCode,
  activeStep,
  onStartRun,
  onCollapse,
  onToggleCode,
  onSelectStep,
}: {
  copy: ScriptCopy;
  expanded: boolean;
  showCode: boolean;
  activeStep: number;
  onStartRun: () => void;
  onCollapse: () => void;
  onToggleCode: (code: boolean) => void;
  onSelectStep: (step: number) => void;
}) {
  const isDone = activeStep >= STEP_COUNT;
  const isRunning = expanded && !isDone;
  const railProgress = Math.min(1, Math.max(0, activeStep / Math.max(1, copy.card.items.length - 1)));

  return (
    <div className={`scr-flip-stage${showCode ? " is-code" : ""}`}>
      <div className={`scr-flip-card${showCode ? " is-code" : ""}`}>
        {/* Front face: compact actionable workflow card + expandable flow drawer */}
        <div
          className="scr-face scr-face--visual"
          aria-hidden={showCode}
          inert={showCode}
        >
          <article className={`scr-visual${expanded ? " is-expanded" : " is-collapsed"}`}>
            <div className="scr-card-top">
              <div className="scr-card-meta">
                <span className={`scr-status-pill${isRunning ? " is-running" : ""}`}>
                  <i aria-hidden="true" />
                  {copy.card.enabled}
                </span>
                <span className="scr-site-tag">{copy.card.site}</span>
              </div>

              <div
                className="scr-card-head"
                onClick={() => {
                  if (!expanded) onStartRun();
                }}
              >
                <h3 className="scr-card-title">{copy.card.title}</h3>
                <p className="scr-card-desc">{copy.card.description}</p>
              </div>

              <div className="scr-card-actions">
                <button
                  type="button"
                  className={`scr-run-btn${isRunning ? " is-running" : ""}`}
                  aria-expanded={expanded}
                  onClick={onStartRun}
                >
                  {isRunning ? (
                    <>
                      <span className="scr-run-spinner" aria-hidden="true" />
                      <span>{copy.card.runningBtn}</span>
                    </>
                  ) : expanded && isDone ? (
                    <>
                      <ReplayIcon />
                      <span>{copy.card.rerunBtn}</span>
                    </>
                  ) : (
                    <>
                      <PlayIcon />
                      <span>{copy.card.runBtn}</span>
                    </>
                  )}
                </button>

                {expanded ? (
                  <button
                    type="button"
                    className="scr-sub-btn"
                    onClick={onCollapse}
                  >
                    {copy.card.collapseBtn}
                  </button>
                ) : null}

                <button
                  type="button"
                  className="scr-flip-btn"
                  onClick={() => onToggleCode(true)}
                >
                  <CodeIcon />
                  <span>{copy.card.flipToCode}</span>
                </button>
              </div>
            </div>

            <div
              className={`scr-drawer${expanded ? " is-open" : ""}`}
              aria-hidden={!expanded}
              inert={!expanded}
            >
              <div className="scr-drawer-inner">
                <ol
                  className="scr-flow-list"
                  style={{ "--scr-rail-progress": String(railProgress) } as React.CSSProperties}
                >
                  {copy.card.items.map((item, index) => {
                    const status =
                      index < activeStep
                        ? "done"
                        : index === activeStep
                          ? "active"
                          : "pending";
                    const statusLabel =
                      status === "done"
                        ? copy.card.statusDone
                        : status === "active"
                          ? copy.card.statusRunning
                          : copy.card.statusPending;

                    return (
                      <li className={`scr-flow-item is-${status}`} key={item.title}>
                        <button
                          type="button"
                          className="scr-flow-row"
                          onClick={() => onSelectStep(index)}
                          aria-current={status === "active" ? "step" : undefined}
                        >
                          <span className="scr-flow-node" aria-hidden="true">
                            {status === "done" ? <CheckIcon /> : null}
                          </span>
                          <span className="scr-flow-copy">
                            <strong>{item.title}</strong>
                            <span>{item.text}</span>
                          </span>
                          <span className="scr-flow-state">{statusLabel}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <div className={`scr-summary${isDone ? " is-done" : ""}`} role="status" aria-live="polite">
                  <span className="scr-summary-icon" aria-hidden="true">
                    {isDone ? <CheckIcon /> : <i className="scr-summary-dot" />}
                  </span>
                  <span>{isDone ? copy.card.summaryDone : copy.card.summaryRunning}</span>
                  <span className="scr-summary-sweep" aria-hidden="true" />
                </div>
              </div>
            </div>
            <span className="scr-card-sweep" aria-hidden="true" />
          </article>
        </div>

        {/* Back face: real underlying WebCross workflow script */}
        <div
          className="scr-face scr-face--code"
          aria-hidden={!showCode}
          inert={!showCode}
        >
          <div className="scr-editor">
            <div className="scr-editor-bar">
              <span className="scr-editor-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="scr-editor-tab">
                <span className="scr-tab-file" aria-hidden="true">JS</span>
                {copy.codeCaption}
              </span>
              <button
                type="button"
                className="scr-flip-btn scr-flip-btn--dark"
                onClick={() => onToggleCode(false)}
              >
                <FlowIcon />
                <span>{copy.card.flipToVisual}</span>
              </button>
            </div>
            <CodeLines />
            <div className="scr-editor-foot">
              <span className="scr-chip">JavaScript</span>
              <span className="scr-chip">api.actions</span>
              <span className="scr-chip">Workflow.execute</span>
              {copy.codeNote ? <span className="scr-editor-note">{copy.codeNote}</span> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getActiveStage(activeStep: number): number {
  if (activeStep >= STEP_COUNT) return 3;
  if (activeStep <= 0) return 0;
  if (activeStep <= 2) return 1;
  return 2;
}

function Pipeline({
  copy,
  expanded,
  activeStep,
}: {
  copy: ScriptCopy;
  expanded: boolean;
  activeStep: number;
}) {
  const activeStage = expanded ? getActiveStage(activeStep) : -1;
  const chainLit = expanded && activeStep >= 3;

  return (
    <ol className="scr-pipeline">
      {copy.steps.map((step, index) => {
        const isActive = expanded && index === activeStage;
        const isDone = expanded && index < activeStage;
        return (
          <li
            className={`scr-stage scr-stage--${index + 1}${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}`}
            key={step.title}
          >
            <span className="scr-stage-index" aria-hidden="true">
              {isDone ? <CheckIcon /> : `0${index + 1}`}
            </span>
            <div className="scr-stage-body">
              <h3 className="scr-stage-title">{step.title}</h3>
              <p className="scr-stage-text">{step.text}</p>
              {index === 2 && (
                <div className="scr-stage-flow" aria-hidden="true">
                  {copy.flowChain.map((site, siteIndex) => (
                    <span key={site}>
                      {siteIndex > 0 && <i className="scr-flow-arrow">→</i>}
                      <b
                        className={chainLit ? "is-lit" : undefined}
                        style={{ "--scr-chain-delay": `${siteIndex * 140}ms` } as CSSProperties}
                      >
                        {site}
                      </b>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function ScriptSection({ copy }: { copy: ScriptCopy }) {
  const sectionRef = useRef<HTMLElement>(null);
  const userInteractedRef = useRef(false);
  const autoStartTimerRef = useRef<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [runId, setRunId] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeMotionPreference,
    getMotionSnapshot,
    getServerMotionSnapshot,
  );

  const markUserInteracted = () => {
    userInteractedRef.current = true;
    if (autoStartTimerRef.current !== null) {
      window.clearTimeout(autoStartTimerRef.current);
      autoStartTimerRef.current = null;
    }
  };

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const scheduleAutoDemo = () => {
      if (userInteractedRef.current || autoStartTimerRef.current !== null) return;
      const delay = prefersReducedMotion ? 0 : 340;
      autoStartTimerRef.current = window.setTimeout(() => {
        autoStartTimerRef.current = null;
        if (userInteractedRef.current) return;
        setExpanded(true);
        setActiveStep(prefersReducedMotion ? STEP_COUNT : 0);
        setRunId((current) => current + 1);
      }, delay);
    };

    if (!prefersReducedMotion) {
      node.dataset.motion = "armed";
    }

    if (typeof IntersectionObserver === "undefined") {
      node.dataset.motion = "live";
      scheduleAutoDemo();
      return () => {
        if (autoStartTimerRef.current !== null) {
          window.clearTimeout(autoStartTimerRef.current);
          autoStartTimerRef.current = null;
        }
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          node.dataset.motion = "live";
          observer.disconnect();
          scheduleAutoDemo();
          break;
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (autoStartTimerRef.current !== null) {
        window.clearTimeout(autoStartTimerRef.current);
        autoStartTimerRef.current = null;
      }
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!expanded || showCode || prefersReducedMotion || activeStep >= STEP_COUNT) return;
    const timer = window.setTimeout(() => {
      setActiveStep((current) => Math.min(STEP_COUNT, current + 1));
    }, STEP_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [expanded, showCode, prefersReducedMotion, activeStep, runId]);

  const handleStartRun = () => {
    markUserInteracted();
    setShowCode(false);
    setExpanded(true);
    setActiveStep(prefersReducedMotion ? STEP_COUNT : 0);
    setRunId((current) => current + 1);
  };

  return (
    <section className="sol-section scr-section" id="script" ref={sectionRef}>
      <div className="sol-section-head">
        <div>
          <span className="sol-kicker">{copy.kicker}</span>
          <h2 className="sol-heading">{copy.title}</h2>
        </div>
        <p className="sol-lead">{copy.lead}</p>
      </div>

      <div className="scr-panel sol-panel">
        <div className="scr-layout">
          <FlipCard
            copy={copy}
            expanded={expanded}
            showCode={showCode}
            activeStep={activeStep}
            onStartRun={handleStartRun}
            onCollapse={() => {
              markUserInteracted();
              setExpanded(false);
            }}
            onToggleCode={(code) => {
              markUserInteracted();
              setShowCode(code);
            }}
            onSelectStep={(nextStep) => {
              markUserInteracted();
              setActiveStep(nextStep);
              setRunId((current) => current + 1);
            }}
          />
          <Pipeline copy={copy} expanded={expanded} activeStep={activeStep} />
        </div>
      </div>
    </section>
  );
}
