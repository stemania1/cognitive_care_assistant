"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { InsightReview } from "../insight-reviews-data";

export function LandingTestimonials({ reviews }: { reviews: InsightReview[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);

    const syncView = () => setPerView(window.innerWidth >= 1024 ? 3 : 1);
    syncView();
    window.addEventListener("resize", syncView);
    return () => {
      mq.removeEventListener("change", syncMotion);
      window.removeEventListener("resize", syncView);
    };
  }, []);

  const maxIndex = Math.max(0, reviews.length - perView);

  const go = useCallback(
    (dir: -1 | 1) => {
      setPaused(true);
      setIndex((current) => {
        const next = current + dir;
        if (next < 0) return maxIndex;
        if (next > maxIndex) return 0;
        return next;
      });
    },
    [maxIndex],
  );

  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, maxIndex]);

  const visible = useMemo(() => {
    return reviews.slice(index, index + perView);
  }, [reviews, index, perView]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
      onPointerDown={() => setPaused(true)}
    >
      <div
        className="grid gap-4 lg:grid-cols-3"
        onTouchStart={(event) => {
          touchX.current = event.changedTouches[0]?.clientX ?? null;
          setPaused(true);
        }}
        onTouchEnd={(event) => {
          const start = touchX.current;
          const end = event.changedTouches[0]?.clientX;
          if (start == null || end == null) return;
          if (end - start > 40) go(-1);
          if (start - end > 40) go(1);
        }}
      >
        {visible.map((review) => (
          <article key={review.id} className="cca-card flex min-h-[18rem] flex-col p-6">
            <p className="text-lg leading-relaxed text-slate-700">&ldquo;{review.quote}&rdquo;</p>
            <footer className="mt-auto pt-5">
              <p className="font-semibold text-slate-900">{review.name}</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-600">
                {review.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </footer>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          className="cca-btn cca-btn-secondary min-w-[52px] px-4"
          aria-label="Previous testimonials"
          onClick={() => go(-1)}
        >
          ‹
        </button>
        <p className="text-sm text-slate-600">
          {index + 1}–{Math.min(index + perView, reviews.length)} of {reviews.length}
        </p>
        <button
          type="button"
          className="cca-btn cca-btn-secondary min-w-[52px] px-4"
          aria-label="Next testimonials"
          onClick={() => go(1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
