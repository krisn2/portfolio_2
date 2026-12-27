"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolioData";

export function Experience() {
  const { experience } = portfolioData;
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="exp-section" aria-labelledby="experience-heading">
      <h2 id="experience-heading">{experience.heading}</h2>
      <ul className="exp-list">
        {experience.items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <li key={item.id} className="exp-item">
              <div className="exp-row-head">
                <span className="monogram" aria-hidden="true">
                  {item.monogram}
                </span>
                <div className="exp-left exp-company-block">
                  {item.companyUrl ? (
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-company exp-company-link"
                    >
                      {item.company}
                    </a>
                  ) : (
                    <span className="exp-company">{item.company}</span>
                  )}
                  <span className="exp-role">{item.role}</span>
                </div>
                <button
                  type="button"
                  className="exp-trigger exp-toggle-btn"
                  aria-expanded={isOpen}
                  aria-controls={item.id}
                  aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.company} details`}
                  onClick={() => toggle(item.id)}
                >
                  <span className="exp-right">
                    <span className="exp-meta">
                      <span>{item.period}</span>
                      <span>{item.location}</span>
                    </span>
                    <svg
                      className="exp-chevron"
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
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>
              </div>
              <div
                id={item.id}
                className={`exp-panel${isOpen ? " open" : ""}`}
                role="region"
                aria-label={`${item.company}, ${item.role}`}
              >
                <div className="exp-panel-inner">
                  <div className="exp-panel-body">
                    <p className="exp-desc">{item.description}</p>
                    <ul className="exp-bullets">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                    <ul className="exp-tools" aria-label="Tools">
                      {item.tools.map((tool) => (
                        <li key={tool.label}>
                          {tool.iconId && (
                            <svg className="tech-icon">
                              <use href={`#${tool.iconId}`} />
                            </svg>
                          )}
                          {tool.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
