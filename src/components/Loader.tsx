"use client";

import { useEffect, useRef } from "react";

export function Loader() {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loader = loaderRef.current;
    const main = document.querySelector("main");
    if (!loader || !main) return;

    const timing = { fill: 3600, timeout: 10000, hold: 230, exit: 470, stagger: 24 };
    const root = document.documentElement;
    const compact = matchMedia("(max-width:767px), (max-width:960px) and (max-height:500px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    const bars = Array.from({ length: 10 }, (_, i) => {
      const el = document.createElement("div");
      el.className = "pillar";
      el.setAttribute("aria-hidden", "true");
      const label = el.appendChild(document.createElement("span"));
      loader.appendChild(el);
      return { el, label, direction: i % 2 ? -1 : 1 };
    });

    const start = performance.now();
    const beat = timing.fill / 10;
    const release = timing.timeout - beat - timing.hold - timing.exit - 9 * timing.stagger - 80;
    let ready = document.readyState === "complete" ? 0 : Infinity;
    const loaded = () => {
      ready = performance.now() - start;
    };
    window.addEventListener("load", loaded, { once: true });

    let frame = 0;
    let finishedAt: number | undefined;
    let previous = -1;
    let value = 0;
    let ghost: HTMLDivElement | undefined;
    let cleaned = false;

    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      clearTimeout(watchdog);
      cancelAnimationFrame(frame);
      window.removeEventListener("load", loaded);
      compact.removeEventListener("change", reorient);
      ghost?.remove();
      loader.hidden = true;
      loader.classList.remove("leaving", "past-middle");
      loader.replaceChildren();
      root.classList.remove("loading");
      (main as HTMLElement & { inert: boolean }).inert = false;
    };

    const reorient = () => {
      if (loader.classList.contains("leaving")) return;
      ghost?.remove();
      if (!reduced.matches && loader.animate) {
        const old = (ghost = loader.cloneNode(true) as HTMLDivElement);
        old.removeAttribute("id");
        old.setAttribute("aria-hidden", "true");
        old.classList.add("ghost");
        loader.before(old);
        const fade = old.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 210,
          fill: "forwards",
        });
        fade.onfinish = fade.oncancel = () => old.remove();
        loader.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 210,
          easing: "ease-out",
        });
      }
      loader.classList.toggle("rows", compact.matches);
    };

    const watchdog = window.setTimeout(cleanup, timing.timeout);
    loader.setAttribute("aria-valuenow", "0");
    loader.classList.toggle("rows", compact.matches);
    loader.hidden = false;
    compact.addEventListener("change", reorient);
    root.classList.add("loading");
    (main as HTMLElement & { inert: boolean }).inert = true;

    const tick = (now: number) => {
      if (cleaned) return;
      const elapsed = Math.max(0, now - start);
      const lastStart = Math.max(9 * beat, Math.min(ready, release));
      const position =
        Math.min(9, elapsed / beat) + Math.min(1, Math.max(0, (elapsed - lastStart) / beat));
      const active = position === 9 ? 8 : Math.min(9, Math.floor(position));
      const step = position - active;
      const number =
        position === 10
          ? 100
          : Math.min(99, active * 10 + Math.min(10, Math.floor(step * 10) + 1));

      for (let i = Math.max(0, previous); i <= active; i++) {
        const { el, label, direction } = bars[i];
        const t = i === active ? step : 1;
        const eased = (1 - (1 + 6 * t) * Math.exp(-6 * t)) / (1 - 7 * Math.exp(-6));
        if (t === 1 && !el.classList.contains("complete")) el.classList.add("complete");
        const remaining = direction * (1 - eased);
        el.style.visibility = "visible";
        el.style.setProperty(
          "--travel",
          reduced.matches
            ? "0px"
            : `calc(${remaining * 100}% - var(--cap) * ${remaining})`
        );
        const digits = String(i === active ? number : (i + 1) * 10);
        if (label.textContent !== digits) label.textContent = digits;
      }
      previous = active;

      if (value !== number) {
        value = number;
        loader.setAttribute("aria-valuenow", String(value));
      }

      if (position === 10) {
        finishedAt ??= now;
        if (now - finishedAt >= timing.hold) {
          if (reduced.matches || !Element.prototype.animate) {
            cleanup();
            return;
          }
          loader.classList.add("leaving");
          const rows = loader.classList.contains("rows");
          const exits = bars.map(
            ({ el, direction }, i) =>
              el.animate(
                [
                  { transform: "none" },
                  {
                    transform: rows
                      ? `translateX(${direction * 101}%)`
                      : `translateY(${-direction * 101}%)`,
                  },
                ],
                {
                  duration: timing.exit,
                  delay: i * timing.stagger,
                  easing: "cubic-bezier(.72,0,.18,1)",
                  fill: "forwards",
                }
              ).finished
          );
          Promise.all(exits).then(cleanup, cleanup);
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cleanup();
    };
  }, []);

  return (
    <div
      ref={loaderRef}
      hidden
      id="loader"
      className="loader"
      role="progressbar"
      aria-label="Loading page"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    />
  );
}
