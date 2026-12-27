"use client";

import { useEffect, useRef, useState } from "react";
import {
  portfolioData,
  WRITING_FALLBACK_COVER,
  type WritingPost,
} from "@/data/portfolioData";

interface WritingProps {
  hidden?: boolean;
}

function formatPublishedDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function CoverImage({
  src,
  alt,
  className,
  loading,
}: {
  src: string;
  alt: string;
  className: string;
  loading?: "lazy" | "eager";
}) {
  const [currentSrc, setCurrentSrc] = useState(src || WRITING_FALLBACK_COVER);

  useEffect(() => {
    setCurrentSrc(src || WRITING_FALLBACK_COVER);
  }, [src]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (currentSrc !== WRITING_FALLBACK_COVER) {
          setCurrentSrc(WRITING_FALLBACK_COVER);
        }
      }}
    />
  );
}

export function Writing({ hidden }: WritingProps) {
  const { writing } = portfolioData;
  const [selectedPost, setSelectedPost] = useState<WritingPost | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedPost) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPost(null);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      triggerRef.current?.focus();
    };
  }, [selectedPost]);

  return (
    <section className="page" id="writing" hidden={hidden}>
      <h2>{writing.heading}</h2>
      <p className="section-lead">{writing.lead}</p>
      <div className="grid">
        {writing.posts.map((post) => (
          <article key={post.id} className="tile">
            <button
              type="button"
              className="writing-card-btn"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setSelectedPost(post);
              }}
              aria-haspopup="dialog"
            >
              <div className="writing-cover-frame">
                <CoverImage
                  src={post.coverSrc}
                  alt={post.coverAlt}
                  className="writing-cover-img"
                  loading="lazy"
                />
              </div>
              <div className="bc-row" style={{ width: "100%" }}>
                <span className="eyebrow">{post.tag}</span>
                {post.publishedAt && (
                  <time className="writing-date" dateTime={post.publishedAt}>
                    {formatPublishedDate(post.publishedAt)}
                  </time>
                )}
              </div>
              <h3 style={{ margin: 0, fontSize: "18px", lineHeight: 1.3 }}>
                {post.title}
              </h3>
              <p style={{ margin: 0 }}>{post.excerpt}</p>
              <span className="writing-read-more">Read post ↗</span>
            </button>
          </article>
        ))}
      </div>

      {selectedPost && (
        <div
          className="writing-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${selectedPost.id}`}
          onClick={() => setSelectedPost(null)}
        >
          <div className="writing-modal" onClick={(e) => e.stopPropagation()}>
            <div className="writing-modal-head">
              <div>
                <div className="writing-modal-meta">
                  <span className="eyebrow" style={{ opacity: 0.7 }}>
                    {selectedPost.tag}
                  </span>
                  {selectedPost.publishedAt && (
                    <time
                      className="writing-date"
                      dateTime={selectedPost.publishedAt}
                    >
                      {formatPublishedDate(selectedPost.publishedAt)}
                    </time>
                  )}
                </div>
                <h3 id={`modal-title-${selectedPost.id}`}>
                  {selectedPost.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="writing-close"
                aria-label="Close article"
                onClick={() => setSelectedPost(null)}
              >
                ×
              </button>
            </div>
            <div className="writing-cover-frame writing-modal-cover">
              <CoverImage
                src={selectedPost.coverSrc}
                alt={selectedPost.coverAlt}
                className="writing-cover-img"
              />
            </div>
            <div className="writing-body">
              {selectedPost.blocks.map((block, idx) => {
                if (block.type === "paragraph") {
                  return <p key={idx}>{block.text}</p>;
                }
                if (block.type === "subheading") {
                  return (
                    <h4
                      key={idx}
                      style={{
                        fontSize: "16px",
                        fontWeight: 600,
                        margin: "20px 0 10px",
                        color: "var(--foreground)",
                      }}
                    >
                      {block.text}
                    </h4>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={idx}>
                      {block.items.map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "formula") {
                  return (
                    <div key={idx} className="writing-formula-card">
                      <div className="writing-formula-title">{block.title}</div>
                      <div className="writing-formula-math">{block.formula}</div>
                      <p className="writing-formula-meta">
                        <strong>Output Range:</strong> {block.outputRange}
                      </p>
                      <p className="writing-formula-meta">
                        <strong>Use Case:</strong> {block.useCase}
                      </p>
                      <p className="writing-formula-meta">
                        <strong>Why it&apos;s accurate:</strong> {block.whyAccurate}
                      </p>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
