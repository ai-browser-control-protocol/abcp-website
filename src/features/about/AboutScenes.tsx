/**
 * The four illustrated moments of "Our story", one per chapter and in chapter
 * order, each built from the site's voxel colleagues plus a few CSS props:
 *
 *   0 rerun   — typing the same job again; a chip counts the runs.
 *   1 banned  — inspecting a storefront that has just been stamped "banned".
 *   2 launch  — the WebCross present on the desk, confetti falling.
 *   3 beyond  — the boss approves while apps float around him.
 *
 * Figures swap between two stills with a hard CSS cut (see about-scenes.css);
 * only the run counter needs JS, and it ticks only while its scene is shown
 * and on screen.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { GiftClip } from "@/components/ui/GiftClip";
import type { AboutCopy } from "@/content/about";
import "./about-scenes.css";

type Scenes = AboutCopy["story"]["scenes"];

export const SCENE_COUNT = 4;

/** Two stills of one figure, cut between on a loop. */
function Frames({ id, a, b, className }: { id: string; a: string; b: string; className: string }) {
  return (
    <span className={`scene-frames ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="scene-cut-a" src={`/folk/${id}-${a}.webp`} alt="" decoding="async" loading="lazy" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="scene-cut-b" src={`/folk/${id}-${b}.webp`} alt="" decoding="async" loading="lazy" />
    </span>
  );
}

function RunCounter({ label, active }: { label: string; active: boolean }) {
  const [run, setRun] = useState(3);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setRun((n) => (n >= 99 ? 3 : n + 1)), 1800);
    return () => clearInterval(id);
  }, [active, visible]);

  const [before, after = ""] = label.split("{n}");
  return (
    <span className="scene-chip scene-rerun-chip" ref={ref}>
      <span className="scene-rerun-icon" />
      {before}
      <b key={run}>{run}</b>
      {after}
    </span>
  );
}

export function AboutScene({ index, scenes, active }: { index: number; scenes: Scenes; active: boolean }) {
  switch (index) {
    case 0:
      return (
        <div className="scene scene-rerun">
          <RunCounter label={scenes.rerun} active={active} />
          <span className="scene-think" />
          <Frames id="w1" a="idle" b="type" className="scene-w1" />
        </div>
      );
    case 1:
      return (
        <div className="scene scene-banned">
          <div className="scene-window">
            <span className="scene-window-bar">
              <i />
              <i />
              <i />
            </span>
            <span className="scene-window-body">
              <span className="scene-window-thumb" />
              <span className="scene-window-lines">
                <i />
                <i />
                <i />
              </span>
            </span>
            <span className="scene-stamp">{scenes.banned}</span>
          </div>
          <Frames id="w2" a="read" b="zoom" className="scene-w2" />
        </div>
      );
    case 2:
      return (
        <div className="scene scene-launch">
          <span className="scene-chip scene-launch-chip">{scenes.launch}</span>
          <span className="scene-confetti">
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          <GiftClip className="scene-gift" />
        </div>
      );
    default:
      return (
        <div className="scene scene-beyond">
          <ul className="scene-apps">
            {scenes.apps.map((app) => (
              <li className="scene-chip" key={app}>
                <span className="scene-app-icon" />
                {app}
              </li>
            ))}
          </ul>
          <Frames id="w3" a="read" b="ok" className="scene-w3" />
        </div>
      );
  }
}
