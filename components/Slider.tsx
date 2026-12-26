"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const AUTOPLAY_MS = 4500;

/** Swipeable row of slides with arrows and gentle auto-play. Children must be <li> elements. */
export function Slider({ label, action, children }: { label: string; action?: ReactNode; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(true);

  const move = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    const first = track?.firstElementChild;
    if (!track || !first) return;
    const max = track.scrollWidth - track.clientWidth;
    const atEnd = track.scrollLeft >= max - 4;
    const atStart = track.scrollLeft <= 4;
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || "0");
    let left = track.scrollLeft + direction * step;
    if (direction === 1 && atEnd) left = 0;
    if (direction === -1 && atStart) left = max;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    let lastTouch = 0;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.4 });
    observer.observe(root);
    const onTouch = () => (lastTouch = Date.now());
    root.addEventListener("touchmove", onTouch, { passive: true });
    const timer = setInterval(() => {
      const busy = root.matches(":hover") || root.querySelector(":focus-visible") || Date.now() - lastTouch < 6000;
      if (visible && !busy && !document.hidden) move(1);
    }, AUTOPLAY_MS);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      root.removeEventListener("touchmove", onTouch);
    };
  }, [playing, move]);

  const button =
    "grid size-11 cursor-pointer place-items-center rounded-full border border-forest/15 bg-white text-forest shadow-card transition-colors hover:border-forest hover:bg-forest hover:text-white";

  return (
    <div ref={rootRef} role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={trackRef}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 py-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden [&>li]:w-[13.5rem] max-sm:gap-3 max-sm:[&>li]:w-[min(70vw,18rem)] [&>li]:shrink-0 [&>li]:snap-start"
      >
        {children}
      </ul>
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? "Pause automatic sliding" : "Start automatic sliding"}
          className={`${button} motion-reduce:hidden`}
        >
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        <button type="button" onClick={() => move(-1)} aria-label="Previous slide" className={button}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next slide" className={button}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
        {action && <div className="ml-auto">{action}</div>}
      </div>
    </div>
  );
}
