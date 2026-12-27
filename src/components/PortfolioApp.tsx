"use client";

import { useCallback, useEffect, useState } from "react";
import { portfolioData, type SectionId } from "@/data/portfolioData";
import { TechIconSprite } from "./TechIconSprite";
import { Loader } from "./Loader";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Experience } from "./Experience";
import { Showcase } from "./Showcase";
import { Projects } from "./Projects";
import { Education } from "./Education";
import { AiLab } from "./AiLab";
import { Writing } from "./Writing";
import { Footer } from "./Footer";

const VALID_SECTIONS: SectionId[] = ["home", "projects", "education", "labs", "writing"];

function resolveHash(): { section: SectionId; targetId?: string } {
  if (typeof window === "undefined") return { section: "home" };
  const hash = window.location.hash.slice(1);
  if (VALID_SECTIONS.includes(hash as SectionId)) {
    return { section: hash as SectionId };
  }
  if (hash.startsWith("project-")) {
    return { section: "projects", targetId: hash };
  }
  return { section: "home" };
}

export function PortfolioApp() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  const updateTitle = useCallback((section: SectionId) => {
    const label =
      section === "home"
        ? "Software Engineer | Real-Time Systems & Applied AI"
        : section === "labs"
          ? "AI Lab"
          : section[0].toUpperCase() + section.slice(1);
    document.title = `${portfolioData.meta.siteName} | ${label}`;
  }, []);

  useEffect(() => {
    const applyHash = () => {
      const { section, targetId } = resolveHash();
      setActiveSection(section);
      updateTitle(section);
      if (targetId) {
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [updateTitle]);

  const handleNavigate = useCallback(
    (section: SectionId, targetId?: string) => {
      setActiveSection(section);
      updateTitle(section);
      const nextHash = targetId ? `#${targetId}` : `#${section}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, "", nextHash);
      }
      if (targetId) {
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    },
    [updateTitle]
  );

  return (
    <>
      <div className="bc-sky" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <Loader />
      <TechIconSprite />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <div className="nav-spacer" aria-hidden="true" />
      <main id="top">
        <section id="home" className="page" hidden={activeSection !== "home"}>
          <Hero />
          <Experience />
          <Showcase onNavigate={handleNavigate} />
        </section>
        <Projects hidden={activeSection !== "projects"} />
        <Education hidden={activeSection !== "education"} />
        <AiLab hidden={activeSection !== "labs"} />
        <Writing hidden={activeSection !== "writing"} />
      </main>
      <Footer />
      <div className="bottom-fade" aria-hidden="true" />
    </>
  );
}
