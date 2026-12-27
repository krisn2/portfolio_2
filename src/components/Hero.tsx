"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData, type SocialLink } from "@/data/portfolioData";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "x":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="#0b0b0c">
          <path d="M17.2 3h2.9l-6.3 7.2L21 21h-5.6l-4.4-5.8L5.9 21H3l6.8-7.8L3 3h5.7l4 5.3L17.2 3Zm-1 16.2h1.6L8 4.7H6.3l9.9 14.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15">
          <defs>
            <linearGradient
              id="ig-tile-grad"
              x1="2"
              y1="22"
              x2="22"
              y2="2"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#FFC84A" />
              <stop offset="0.35" stopColor="#F9407B" />
              <stop offset="0.72" stopColor="#B429A5" />
              <stop offset="1" stopColor="#6A47D6" />
            </linearGradient>
          </defs>
          <g
            fill="none"
            stroke="url(#ig-tile-grad)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5.2" />
            <circle cx="12" cy="12" r="3.9" />
          </g>
          <circle cx="17.2" cy="6.8" r="1.25" fill="url(#ig-tile-grad)" />
        </svg>
      );
    case "email":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15">
          <rect x="2.6" y="5" width="18.8" height="14" rx="3.2" fill="#f2b94b" />
          <path
            d="M4.4 8.4l6.3 4.6a2.2 2.2 0 0 0 2.6 0l6.3-4.6"
            fill="none"
            stroke="#33301f"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function Hero() {
  const { hero } = portfolioData;
  const videoRef = useRef<HTMLVideoElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);
  const laughTimerRef = useRef<number | null>(null);
  const laughEndRef = useRef<number | null>(null);
  const [avatarSrc, setAvatarSrc] = useState(hero.avatar.idle);

  useEffect(() => {
    const video = videoRef.current;
    const film = filmRef.current;
    if (!video || !film) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (reduced.matches || !visible || document.hidden) {
        video.pause();
        film.classList.remove("playing");
        return;
      }
      video.muted = true;
      if (!video.hasAttribute("src")) {
        video.src = hero.videoSrc;
      }
      video.play().catch(() => film.classList.remove("playing"));
    };

    const onPlaying = () => film.classList.toggle("playing", !reduced.matches && visible);
    const onError = () => film.classList.remove("playing");

    video.addEventListener("playing", onPlaying);
    video.addEventListener("error", onError);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);

    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      observer.observe(film);
    } else {
      visible = true;
      sync();
    }

    return () => {
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      observer?.disconnect();
    };
  }, [hero.videoSrc]);

  useEffect(() => {
    return () => {
      if (laughTimerRef.current !== null) window.clearInterval(laughTimerRef.current);
      if (laughEndRef.current !== null) window.clearTimeout(laughEndRef.current);
    };
  }, []);

  const stopLaugh = () => {
    if (laughTimerRef.current !== null) window.clearInterval(laughTimerRef.current);
    if (laughEndRef.current !== null) window.clearTimeout(laughEndRef.current);
    laughTimerRef.current = null;
    laughEndRef.current = null;
    setAvatarSrc(hero.avatar.idle);
  };

  const handleMascotClick = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopLaugh();
    let toggle = true;
    setAvatarSrc(hero.avatar.laugh1);
    laughTimerRef.current = window.setInterval(() => {
      toggle = !toggle;
      setAvatarSrc(toggle ? hero.avatar.laugh1 : hero.avatar.laugh2);
    }, 150);
    laughEndRef.current = window.setTimeout(stopLaugh, 1200);
  };

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: SocialLink
  ) => {
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    const tile = e.currentTarget;
    tile.classList.remove("bouncing");
    void tile.offsetWidth;
    tile.classList.add("bouncing");
    window.setTimeout(() => {
      if (link.external) {
        window.open(link.href, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = link.href;
      }
    }, 320);
  };

  return (
    <>
      <div className="orbit">
        <div className="film" ref={filmRef}>
          <img
            src={hero.posterSrc}
            alt={hero.posterAlt}
            width={1280}
            height={720}
            fetchPriority="high"
          />
          <video
            ref={videoRef}
            id="hero-film"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster={hero.posterSrc}
            aria-hidden="true"
            disablePictureInPicture
          />
        </div>
      </div>

      <header className="identity">
        <h1 className="hero-line">
          {hero.greetingPrefix}
          <span className="hero-name-slot">
            {hero.name}
            <span className="hero-mascot">
              <svg className="hero-bench" viewBox="0 0 46 34" aria-hidden="true">
                <rect x="4" y="16" width="38" height="5" rx="1" fill="#8b5a3c" />
                <rect x="4" y="16" width="38" height="2" fill="#a87250" />
                <rect x="8" y="21" width="4" height="13" fill="#6b422a" />
                <rect x="34" y="21" width="4" height="13" fill="#6b422a" />
                <rect x="11" y="27" width="24" height="3" fill="#593622" />
              </svg>
              <img
                className="hero-char"
                id="hero-char"
                src={avatarSrc}
                alt={hero.avatar.alt}
                width={32}
                height={40}
              />
              <button
                type="button"
                className="hero-mascot-btn"
                id="hero-mascot-btn"
                aria-label={hero.avatar.buttonLabel}
                onClick={handleMascotClick}
              />
            </span>
          </span>
          {" — a "}
          <strong className="hero-role">{hero.role}</strong>
          {hero.greetingSuffix}
        </h1>
        <p className="hero-reach">
          {hero.reachPrefix}
          <span className="icon-tiles">
            {hero.socials.map((social) => (
              <a
                key={social.id}
                className="icon-tile"
                href={social.href}
                aria-label={social.label}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noreferrer noopener" : undefined}
                onClick={(e) => handleSocialClick(e, social)}
              >
                <SocialIcon id={social.id} />
              </a>
            ))}
          </span>
          {hero.reachSuffix}
        </p>
      </header>
    </>
  );
}
