"use client";

/**
 * Section 03 — custom Chromium engine and native execution path.
 *
 * Two lanes make the architectural difference visible in motion: WebCross
 * runs actions natively inside its custom Chromium engine, so a single glowing
 * pulse drops down the wire and lands quickly; a standard browser with an
 * external plugin or automation tool has to cross extra translation layers and
 * round trips, so each handoff visibly holds it back. Under the lanes the
 * relative execution-time illustration fills on first view.
 *
 * All animation is CSS. The component only flips `data-motion` on the section
 * via IntersectionObserver — it never sets React state from an effect, so the
 * markup and the hydrated tree stay identical. With reduced motion (or no
 * JS) the section renders in its final state and nothing moves.
 */
import Image from "next/image";
import { useEnterMotion } from "./useEnterMotion";
import type { SolutionsCopy } from "@/content/solutions";
import "./engine-section.css";

export function EngineSection({ copy }: { copy: SolutionsCopy["engine"] }) {
  const ref = useEnterMotion<HTMLElement>();

  return (
    <section className="sol-section eng-section" id="engine" ref={ref}>
      <div className="sol-section-head">
        <div>
          <span className="sol-kicker">{copy.kicker}</span>
          <h2 className="sol-heading">{copy.title}</h2>
        </div>
        <p className="sol-lead">{copy.lead}</p>
      </div>

      <div className="eng-panel sol-panel">
        <div className="eng-inner">
          <h3 className="eng-caption">{copy.diagramTitle}</h3>

          <div className="eng-lanes">
            <article className="eng-lane eng-lane--direct">
              <header className="eng-lane-head">
                <h4 className="eng-lane-name">
                  <Image src="/brand/webcross-icon.webp" alt="" width={24} height={18} />
                  {copy.direct.label}
                </h4>
                <span className="eng-lane-sub">{copy.direct.sub}</span>
              </header>
              <div className="eng-flow eng-flow--direct">
                <span className="eng-node eng-node--root">{copy.direct.agent}</span>
                <span className="eng-bridge">
                  <span className="eng-hop">
                    {copy.direct.hop}
                  </span>
                  <span className="eng-pulse eng-pulse--direct" aria-hidden="true" />
                </span>
                <span className="eng-node eng-node--core">
                  <span className="eng-core-dot" aria-hidden="true" />
                  {copy.direct.kernel}
                </span>
              </div>
              <p className="eng-note">
                <span className="eng-note-dot eng-note-dot--mint" aria-hidden="true" />
                {copy.direct.note}
              </p>
              <span className="eng-lane-sweep" aria-hidden="true" />
            </article>

            <article className="eng-lane eng-lane--shim">
              <header className="eng-lane-head">
                <h4 className="eng-lane-name">{copy.shim.label}</h4>
                <span className="eng-lane-sub">{copy.shim.sub}</span>
              </header>
              <div className="eng-flow">
                <span className="eng-node eng-node--root">{copy.shim.agent}</span>
                <span className="eng-wire" aria-hidden="true">
                  <span className="eng-pulse eng-pulse--1" />
                  <span className="eng-bead eng-bead--1" />
                </span>
                <span className="eng-node eng-node--step">{copy.shim.adapter}</span>
                <span className="eng-wire" aria-hidden="true">
                  <span className="eng-pulse eng-pulse--2" />
                  <span className="eng-bead eng-bead--2" />
                </span>
                <span className="eng-node eng-node--step">{copy.shim.protocol}</span>
                <span className="eng-wire" aria-hidden="true">
                  <span className="eng-pulse eng-pulse--3" />
                  <span className="eng-bead eng-bead--3" />
                </span>
                <span className="eng-node eng-node--kernel">{copy.shim.kernel}</span>
              </div>
              <p className="eng-note">
                <span className="eng-note-dot eng-note-dot--amber" aria-hidden="true" />
                {copy.shim.note}
              </p>
            </article>
          </div>

          <div className="eng-speed">
            <h3 className="eng-caption eng-caption--speed">{copy.speedTitle}</h3>
            <div className="eng-bars">
              <div className="eng-bar-row eng-bar-row--direct">
                <span className="eng-bar-name">{copy.speedRows.webcross}</span>
                <span className="eng-bar-track" aria-hidden="true">
                  <span className="eng-bar-fill" />
                </span>
                <span className="eng-bar-value">{copy.speedValues.webcross}</span>
              </div>
              <div className="eng-bar-row eng-bar-row--legacy">
                <span className="eng-bar-name">{copy.speedRows.legacy}</span>
                <span className="eng-bar-track" aria-hidden="true">
                  <span className="eng-bar-fill" />
                </span>
                <span className="eng-bar-value">{copy.speedValues.legacy}</span>
              </div>
            </div>
            <p className="sol-fineprint">{copy.speedNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
