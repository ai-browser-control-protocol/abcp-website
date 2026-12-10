/**
 * "Our story": a dated timeline beside one illustrated card. Each chapter has
 * its own scene and accent colour (AboutScene). On wide screens the card stays
 * in view and switches to the chapter being read; on narrow screens the sticky
 * card is hidden and every chapter carries its own smaller card instead.
 *
 * Without JavaScript the wide card shows the first chapter.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import type { AboutCopy } from "@/content/about";
import { AboutScene, SCENE_COUNT } from "./AboutScenes";

/** Accent per chapter, from the site palette (tokens.css --accent-*). */
const TONES = ["yellow", "sky", "green", "purple"] as const;
const toneOf = (index: number) => TONES[index % TONES.length];

export function AboutStory({ story }: { story: AboutCopy["story"] }) {
  const [current, setCurrent] = useState(0);
  // True once the card follows the reader; other chapters' titles then step back.
  const [tracking, setTracking] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const chapters = story.chapters.slice(0, SCENE_COUNT);

  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof IntersectionObserver === "undefined") return;
    const wide = window.matchMedia("(min-width: 901px)");
    let observer: IntersectionObserver | null = null;

    const connect = () => {
      observer?.disconnect();
      observer = null;
      setTracking(wide.matches);
      if (!wide.matches) return;
      // A chapter becomes current when it crosses a thin band just above the middle of the viewport.
      // Two neighbours can sit in the band at once (one's bottom, the next one's top); the lower one
      // is the one being read, so the highest index in the band wins.
      const inBand = new Set<number>();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            if (entry.isIntersecting) inBand.add(index);
            else inBand.delete(index);
          }
          if (inBand.size) setCurrent(Math.max(...inBand));
        },
        { rootMargin: "-42% 0px -52% 0px" },
      );
      list.querySelectorAll<HTMLElement>("[data-index]").forEach((item) => observer?.observe(item));
    };

    connect();
    wide.addEventListener("change", connect);
    return () => {
      wide.removeEventListener("change", connect);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className={`about-story-body${tracking ? " is-tracking" : ""}`}>
      <figure className="about-stage" data-tone={toneOf(current)} aria-hidden="true">
        <div className="about-stage-panel">
          {chapters.map((chapter, index) => (
            <div className={`about-stage-scene${index === current ? " is-on" : ""}`} key={chapter.title}>
              <AboutScene index={index} scenes={story.scenes} active={tracking && index === current} />
            </div>
          ))}
        </div>
        <figcaption className="about-stage-caption">
          <span>{chapters[current]?.stage}</span>
          <span className="about-stage-dots">
            {chapters.map((chapter, index) => (
              <i className={index === current ? "is-on" : undefined} key={chapter.title} />
            ))}
          </span>
        </figcaption>
      </figure>

      <ol className="about-chapters" ref={listRef}>
        {chapters.map((chapter, index) => (
          <li
            className={`about-chapter${tracking && current === index ? " is-current" : ""}`}
            data-index={index}
            data-tone={toneOf(index)}
            key={chapter.title}
          >
            {/* Narrow screens only: this chapter's own card. */}
            <div className="about-chapter-art" aria-hidden="true">
              <div className="about-stage-panel">
                <AboutScene index={index} scenes={story.scenes} active={!tracking} />
              </div>
            </div>
            <p className="about-chapter-stage">
              {chapter.stage}
              {chapter.status ? <span>{chapter.status}</span> : null}
            </p>
            <h3>{chapter.title}</h3>
            <p className="about-chapter-text">{chapter.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
