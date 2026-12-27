"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData, type SectionId } from "@/data/portfolioData";

interface ShowcaseProps {
  onNavigate: (section: SectionId, targetId?: string) => void;
}

export function Showcase({ onNavigate }: ShowcaseProps) {
  const { showcase } = portfolioData;
  const trackRef = useRef<HTMLDivElement>(null);
  const [prevDisabled, setPrevDisabled] = useState(true);
  const [nextDisabled, setNextDisabled] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const syncArrows = () => {
      setPrevDisabled(track.scrollLeft <= 4);
      setNextDisabled(track.scrollLeft >= track.scrollWidth - track.clientWidth - 4);
    };

    track.addEventListener("scroll", syncArrows, { passive: true });
    window.addEventListener("resize", syncArrows);
    syncArrows();

    return () => {
      track.removeEventListener("scroll", syncArrows);
      window.removeEventListener("resize", syncArrows);
    };
  }, []);

  const step = (dir: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".cooked-card");
    const dist = (card ? card.getBoundingClientRect().width : track.clientWidth * 0.8) + 20;
    track.scrollBy({
      left: dir * dist,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <section className="cooked-section" aria-labelledby="showcase-heading">
      <hr className="hairline" />
      <h2 id="showcase-heading">{showcase.heading}</h2>
      <div className="carousel-wrap">
        <div
          className="carousel-track"
          id="cooked-track"
          ref={trackRef}
          role="group"
          aria-label="Featured work"
          tabIndex={0}
        >
          {showcase.items.map((item) => (
            <figure key={item.title} className="cooked-card">
              <a
                className="cooked-frame"
                href={item.targetId ? `#${item.targetId}` : `#${item.targetSection}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.targetSection, item.targetId);
                }}
              >
                <div className="cooked-frame-top">
                  <span>{item.eyebrow}</span>
                  <span>{item.category}</span>
                </div>
                <div>
                  <h3 className="cooked-frame-title">{item.title}</h3>
                  <p className="cooked-frame-desc">{item.description}</p>
                </div>
                <div className="stack-list">
                  {item.stack.map((tech) => (
                    <span key={tech.label} className="stack-pill">
                      {tech.iconId && (
                        <svg className="tech-icon">
                          <use href={`#${tech.iconId}`} />
                        </svg>
                      )}
                      {tech.label}
                    </span>
                  ))}
                </div>
              </a>
            </figure>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <div className="carousel-pill">
          <button
            type="button"
            className="carousel-btn"
            id="cooked-prev"
            aria-label="Previous item"
            disabled={prevDisabled}
            onClick={() => step(-1)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="carousel-btn"
            id="cooked-next"
            aria-label="Next item"
            disabled={nextDisabled}
            onClick={() => step(1)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
