"use client";

import { useEffect, useRef, useState } from "react";
import type { ExpertProfile } from "./landing-content";

function ExpertProfileCard({ expert, index }: { expert: ExpertProfile; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    const fallback = window.setTimeout(() => setVisible(true), 1800);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <article
      ref={ref}
      className={`cca-expert-profile${visible ? " is-visible" : ""}`}
      style={{ transitionDelay: visible ? `${index * 90}ms` : "0ms" }}
    >
      {expert.headshotSrc ? (
        <img src={expert.headshotSrc} alt="" className="cca-expert-headshot" />
      ) : null}
      <p className="cca-expert-quote-mark" aria-hidden="true">
        “
      </p>
      <blockquote className="cca-expert-quote">
        <p>{expert.quote}</p>
      </blockquote>
      <footer className="cca-expert-meta">
        <h3>{expert.name}</h3>
        <p className="cca-expert-title">{expert.title}</p>
        {expert.affiliation ? <p className="cca-expert-affiliation">{expert.affiliation}</p> : null}
        {expert.details.length > 0 ? (
          <ul>
            {expert.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        ) : null}
      </footer>
    </article>
  );
}

export function ExpertPerspectives({ experts }: { experts: ExpertProfile[] }) {
  return (
    <div className="cca-expert-grid">
      {experts.map((expert, index) => (
        <ExpertProfileCard key={expert.id} expert={expert} index={index} />
      ))}
    </div>
  );
}
