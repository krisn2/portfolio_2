"use client";

import { portfolioData, type SectionId } from "@/data/portfolioData";

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

function NavIcon({ id }: { id: SectionId }) {
  switch (id) {
    case "home":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        >
          <path d="M3 10l9-8 9 8v11h-6v-7H9v7H3Z" />
        </svg>
      );
    case "projects":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        >
          <path d="M2 5h8l2 3h10v12H2Z" />
        </svg>
      );
    case "education":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        >
          <path d="m2 10 10-5 10 5-10 5-10-5Z" />
          <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
        </svg>
      );
    case "labs":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        >
          <path d="M9 3h6M10 3v5.5L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 8.5V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case "writing":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        >
          <path d="M3 21l4-13 9-3 4 4-3 9ZM3 21l9-9M14 4l2-2 7 7-2 2" />
        </svg>
      );
  }
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const handleToggleTheme = () => {
    const root = document.documentElement;
    const dark = root.classList.toggle("dark");
    root.setAttribute("data-theme", dark ? "dark" : "light");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <header className="site-nav-wrap">
      <nav className="bc-glass" aria-label="Pages">
        {portfolioData.nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={item.label}
            data-tip={item.tip}
            aria-current={activeSection === item.id ? "page" : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.id);
            }}
          >
            <NavIcon id={item.id} />
          </a>
        ))}
        <span className="nav-divider" aria-hidden="true" />
        <button
          id="theme"
          type="button"
          className="bc-action bc-secondary"
          aria-label="Switch light and dark theme"
          data-tip="Theme"
          onClick={handleToggleTheme}
        >
          <svg
            className="icon-moon"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
          </svg>
          <svg
            className="icon-sun"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
