"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolioData";

export function Footer() {
  const { meta, footer } = portfolioData;
  const [timeText, setTimeText] = useState("");
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: meta.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    const update = () => setTimeText(`${formatter.format(new Date())} IST`);
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [meta.timezone]);

  return (
    <footer className="site-footer">
      <hr className="hairline" />
      <div className="footer-row">
        <p>
          {footer.greetingPrefix}
          <a href={`mailto:${meta.email}`}>{meta.email}</a>
        </p>
        <ul className="footer-links">
          {footer.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer noopener" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li aria-hidden="true">·</li>
          <li>
            <time suppressHydrationWarning>{timeText}</time>
          </li>
        </ul>
      </div>
      <p className="footer-note">{meta.location}</p>
      <p className="footer-note footer-copyright" suppressHydrationWarning>
        © {currentYear} {meta.siteName}. All rights reserved.
      </p>
    </footer>
  );
}
