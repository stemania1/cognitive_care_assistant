"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedSurveyStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const decimals = Number.isInteger(value) ? 0 : value.toString().split(".")[1]?.length ?? 1;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(value);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 900;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - t) ** 3;
          setShown(value * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        {shown.toFixed(decimals)}
        <span className="text-2xl text-sky-100 sm:text-3xl">{suffix}</span>
      </p>
      <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-relaxed text-sky-50 sm:text-base">{label}</p>
    </div>
  );
}
