"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData, type Certification } from "@/data/portfolioData";

interface EducationProps {
  hidden?: boolean;
}

export function Education({ hidden }: EducationProps) {
  const { education } = portfolioData;
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      triggerRef.current?.focus();
    };
  }, [previewCert]);

  return (
    <section id="education" className="page" hidden={hidden}>
      <h2>{education.heading}</h2>
      <p className="section-lead">{education.lead}</p>
      <ul className="edu-list">
        {education.degrees.map((deg) => (
          <li key={deg.school} className="edu-item">
            <div className="edu-left">
              <span className="monogram" aria-hidden="true">
                {deg.monogram}
              </span>
              <div>
                <span className="edu-school">{deg.school}</span>
                <span className="edu-degree">{deg.degree}</span>
              </div>
            </div>
            <div className="edu-meta">
              <span>{deg.period}</span>
              <span>{deg.location}</span>
            </div>
          </li>
        ))}
      </ul>

      <div className="cert-section">
        <h3>{education.certificationsHeading}</h3>
        <ul className="cert-list">
          {education.certifications.map((cert) => {
            const hasImage = Boolean(cert.imageSrc && !brokenImages[cert.title]);
            return (
              <li key={cert.title} className="cert-item">
                <div className="cert-item-content">
                  <div className="cert-item-text">
                    <span>
                      {cert.title} — {cert.issuer}
                    </span>
                    {cert.credentialUrl && (
                      <a
                        className="cert-verify-link"
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Verify credential <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                  {hasImage && cert.imageSrc && (
                    <button
                      type="button"
                      className="cert-thumb-btn"
                      aria-label={`Preview ${cert.title} certificate`}
                      onClick={(e) => {
                        triggerRef.current = e.currentTarget;
                        setPreviewCert(cert);
                      }}
                    >
                      <img
                        src={cert.imageSrc}
                        alt={`${cert.title} certificate from ${cert.issuer}`}
                        className="cert-thumb"
                        loading="lazy"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [cert.title]: true }))
                        }
                      />
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="skills-showcase">
        <h3>{education.skillsHeading}</h3>
        <div className="skills-icons-grid">
          {education.skills.map((skill) => (
            <span key={skill.label} className="stack-pill">
              {skill.iconId && (
                <svg className="tech-icon">
                  <use href={`#${skill.iconId}`} />
                </svg>
              )}
              {skill.label}
            </span>
          ))}
        </div>
      </div>

      {previewCert && previewCert.imageSrc && (
        <div
          className="writing-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCert.title} certificate preview`}
          onClick={() => setPreviewCert(null)}
        >
          <div className="writing-modal" onClick={(e) => e.stopPropagation()}>
            <div className="writing-modal-head">
              <div>
                <span className="eyebrow" style={{ display: "block", marginBottom: "6px", opacity: 0.7 }}>
                  {previewCert.issuer}
                </span>
                <h3>{previewCert.title}</h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="writing-close"
                aria-label="Close certificate preview"
                onClick={() => setPreviewCert(null)}
              >
                ×
              </button>
            </div>
            <img
              src={previewCert.imageSrc}
              alt={`${previewCert.title} certificate from ${previewCert.issuer}`}
              className="cert-modal-img"
            />
          </div>
        </div>
      )}
    </section>
  );
}
