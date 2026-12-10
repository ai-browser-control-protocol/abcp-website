/**
 * Two voxel colleagues beside "About WebCross", acting out one hand-off:
 * w1 types, smiles, turns and passes the work over; w2 receives it, reads,
 * checks it under a glass, writes it up and holds up the result. Then again.
 *
 * Same stills and beats as the homepage relay (PixelFolk), cut down to two
 * people. Each figure is a stack of stills with exactly one visible; the clock
 * stops while the pair is off screen, and the first frame shows without JS.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { useImagePreload } from "@/components/ui/useImagePreload";

type Shot = { f: string; ms: number };

const CAST = [
  {
    id: "w1",
    frames: ["idle", "type", "smile", "turn", "hand"],
    rest: "idle",
    shots: [
      { f: "idle", ms: 520 },
      { f: "type", ms: 360 },
      { f: "idle", ms: 180 },
      { f: "type", ms: 360 },
      { f: "idle", ms: 180 },
      { f: "type", ms: 360 },
      { f: "smile", ms: 820 },
      { f: "turn", ms: 520 },
      { f: "hand", ms: 900 },
    ] as Shot[],
  },
  {
    id: "w2",
    frames: ["recv", "read", "zoom", "write", "done"],
    rest: "read",
    shots: [
      { f: "recv", ms: 850 },
      { f: "read", ms: 760 },
      { f: "zoom", ms: 900 },
      { f: "write", ms: 900 },
      { f: "done", ms: 1400 },
    ] as Shot[],
  },
] as const;

const SOURCES = CAST.flatMap((actor) => actor.frames.map((frame) => `/folk/${actor.id}-${frame}.webp`));

export function AboutFolk() {
  const [pos, setPos] = useState({ actor: 0, shot: 0 });
  const [live, setLive] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const ready = useImagePreload(SOURCES);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting && !reduce.matches), {
      threshold: 0.15,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!live || !ready) return;
    const shots = CAST[pos.actor].shots;
    const id = setTimeout(() => {
      if (pos.shot + 1 < shots.length) setPos({ actor: pos.actor, shot: pos.shot + 1 });
      else setPos({ actor: (pos.actor + 1) % CAST.length, shot: 0 });
    }, shots[pos.shot].ms);
    return () => clearTimeout(id);
  }, [pos, live, ready]);

  return (
    <div className="about-folk" ref={hostRef} aria-hidden="true">
      {CAST.map((actor, i) => {
        const current = i === pos.actor ? actor.shots[pos.shot].f : actor.rest;
        return (
          <div key={actor.id} className={`about-folk-fig about-folk-${actor.id}`}>
            {actor.frames.map((f) => (
              // Stacked animation frames (as in PixelFolk); next/image would add a wrapper per still.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={f}
                className={f === current ? "is-on" : undefined}
                src={`/folk/${actor.id}-${f}.webp`}
                alt=""
                decoding="async"
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
