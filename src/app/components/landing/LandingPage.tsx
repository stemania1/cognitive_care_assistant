"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrainNetDiagram } from "../brainnet/BrainNetDiagram";
import { AnimatedSurveyStat } from "./AnimatedSurveyStat";
import { LandingTestimonials } from "./LandingTestimonials";
import { MyoWareShowcase } from "./MyoWareShowcase";
import {
  ALL_TESTIMONIALS,
  APP_MODULES,
  BRAINNET_HIGHLIGHTS,
  EXPERT_PROFILES,
  NAV_LINKS,
  RESEARCH_TOPICS,
  RESPONDENT_GROUPS,
  SENSING_POINTS,
  SIGN_IN_HREF,
  SURVEY_STATS,
  WHO_STATS,
} from "./landing-content";
import "./landing.css";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - 88;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const heroPhotoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const photo = heroPhotoRef.current;
    if (!hero || !photo) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const hoverNone = window.matchMedia("(hover: none)");
    if (reduced.matches || coarse.matches || hoverNone.matches) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const apply = () => {
      photo.style.setProperty("--cca-hero-parallax-x", `${currentX.toFixed(2)}px`);
      photo.style.setProperty("--cca-hero-parallax-y", `${currentY.toFixed(2)}px`);
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      apply();
      if (Math.abs(targetX - currentX) > 0.04 || Math.abs(targetY - currentY) > 0.04) {
        frame = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        apply();
        frame = 0;
      }
    };

    const startTick = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx)) * 10;
      targetY = Math.max(-1, Math.min(1, ny)) * 10;
      startTick();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      startTick();
    };

    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);
    return () => {
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="cca-landing min-h-screen">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="cca-landing-nav relative">
        <div className="mx-auto flex min-h-[72px] w-[min(1180px,100%)] items-center gap-3 px-4 sm:px-6">
          <Link href="/landing" className="flex min-w-0 items-center gap-3" aria-label="Cognitive Care Assistant home">
            <span className="relative h-11 w-11 overflow-hidden rounded-xl bg-[#071428]">
              <Image src="/digital_brain.png" alt="" width={44} height={44} className="object-contain p-1.5" priority />
            </span>
            <span className="hidden truncate text-base font-semibold tracking-tight text-[#0b1f3a] sm:block">
              Cognitive Care Assistant
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Landing page">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-[0.95rem] font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToId(item.href.slice(1));
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Link href={SIGN_IN_HREF} className="cca-btn cca-hero-btn cca-hero-btn-primary ml-auto lg:ml-3">
            Sign In
          </Link>

          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="landing-mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden className="text-2xl leading-none">
              {menuOpen ? "×" : "☰"}
            </span>
          </button>
        </div>
        {menuOpen && (
          <nav id="landing-mobile-nav" className="absolute left-0 right-0 top-full z-50 border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:hidden" aria-label="Mobile">
            <div className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-lg font-medium text-slate-800"
                  onClick={(event) => {
                    event.preventDefault();
                    const id = item.href.slice(1);
                    setMenuOpen(false);
                    window.setTimeout(() => scrollToId(id), 40);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        <section id="home" ref={heroRef} className="cca-hero scroll-mt-24">
          <div className="cca-hero-atmosphere" aria-hidden="true" />
          <div className="cca-hero-inner">
            <div className="cca-hero-copy">
              <p className="cca-kicker cca-hero-kicker">Cognitive Care Assistant</p>
              <h1 className="cca-hero-title">
                Reimagining the Future of{" "}
                <span className="cca-hero-title-accent">Dementia Care.</span>
              </h1>
              <p className="cca-hero-lead">
                Bridging biomedical engineering, artificial intelligence, and cognitive monitoring to empower
                caregivers and support individuals living with dementia.
              </p>
              <div className="cca-hero-actions">
                <a
                  href="#innovation"
                  className="cca-hero-cta cca-hero-cta-primary"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToId("innovation");
                  }}
                >
                  Explore Our Innovation
                </a>
                <a
                  href="#research"
                  className="cca-hero-cta cca-hero-cta-secondary"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToId("research");
                  }}
                >
                  See the Research
                </a>
                <Link href={SIGN_IN_HREF} className="cca-hero-text-link">
                  Open CCA App
                </Link>
              </div>
              <p className="cca-hero-award">
                <Image
                  src="/images/CAClogo-dome-only-color.png"
                  alt=""
                  width={44}
                  height={44}
                  className="cca-hero-award-logo"
                />
                <span>Winner of the 2025 Congressional App Challenge, Florida District 17.</span>
              </p>
            </div>
            <figure className="cca-hero-photo">
              <div ref={heroPhotoRef} className="cca-hero-photo-frame">
                <Image
                  src="/images/CCA-Original-Photo-Tablet.png"
                  alt="An older adult using the Cognitive Care Assistant dashboard on a tablet"
                  width={815}
                  height={608}
                  className="cca-hero-photo-image"
                  priority
                />
              </div>
            </figure>
          </div>
        </section>

        <section className="cca-stat-band px-5 py-16 sm:px-8" aria-labelledby="need-heading">
          <div className="cca-wrap">
            <h2 id="need-heading" className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">
              The Growing Need for Cognitive Care Innovation
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {WHO_STATS.map((stat) => (
                <div key={stat.value} className="text-center">
                  <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{stat.value}</p>
                  <p className="mx-auto mt-3 max-w-xs text-base text-blue-50">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-blue-50">
              Sources:{" "}
              <a className="inline-flex min-h-11 items-center underline underline-offset-2" href="https://www.who.int/news-room/fact-sheets/detail/dementia">
                World Health Organization
              </a>
              {" · "}
              <a className="inline-flex min-h-11 items-center underline underline-offset-2" href="https://www.alzint.org/about/dementia-facts-figures/dementia-statistics/">
                Alzheimer&apos;s Disease International
              </a>
            </p>
          </div>
        </section>

        <section id="innovation" className="cca-section scroll-mt-24">
          <div className="cca-wrap">
            <p className="cca-kicker">Introducing Cognitive Care Assistant</p>
            <h2 className="cca-h2 text-[#0b1f3a]">Intelligence Meets Compassion.</h2>
            <p className="cca-lead">
              Cognitive Care Assistant integrates cognitive engagement, daily routines, embedded biomedical
              sensing, and caregiver insights into one connected digital health platform.
            </p>

            <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Existing prototype sensing</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight text-[#0b1f3a]">Intelligent Biomedical Sensing</h3>
                <ul className="mt-5 space-y-2 text-lg text-slate-700">
                  {SENSING_POINTS.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-500" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-slate-500">
                  Early prototype visualization. Hardware shown here is a research prototype, not a commercial medical device.
                </p>
              </div>
              <figure className="cca-card overflow-hidden p-3">
                <Image
                  src="/images/cca-latest-prototype-hardware.png"
                  alt="Latest CCA prototype hardware: matte black enclosure with brain and CCA branding, shown assembled and exploded with circuit boards and electrode pads"
                  width={1774}
                  height={887}
                  className="cca-photo"
                />
                <figcaption className="px-2 py-3 text-sm text-slate-500">
                  Latest CCA prototype hardware, shown as a research prototype rather than a commercial product.
                </figcaption>
              </figure>
            </div>

            <div className="mt-16">
              <h3 className="text-3xl font-semibold tracking-tight text-[#0b1f3a]">Explore Our Innovation</h3>
              <p className="mt-3 max-w-2xl text-lg text-slate-600">
                Inspect the MyoWare enclosure concept in three dimensions, including the underside, electrode opening, and hardware access points.
              </p>
              <div className="mt-6">
                <MyoWareShowcase />
              </div>
            </div>

            <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
              <div className="cca-card order-2 p-6 lg:order-1">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Caregiver dashboard modules</p>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  These are the six primary modules in the existing CCA application. This overview lists the modules only and does not repeat the hero photograph.
                </p>
                <ol className="mt-5 space-y-3">
                  {APP_MODULES.map((module, index) => (
                    <li key={module} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0b1f3a] text-sm font-semibold text-white">
                        {index + 1}
                      </span>
                      <span className="font-medium text-slate-800">{module}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="order-1 lg:order-2">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Existing application</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight text-[#0b1f3a]">Connected Cognitive Care</h3>
                <p className="mt-4 text-lg text-slate-600">
                  The current CCA application brings daily support modules into one caregiver-facing dashboard.
                </p>
                <Link href={SIGN_IN_HREF} className="cca-btn cca-btn-primary mt-6">
                  Explore the CCA Platform
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="technology" className="cca-section cca-dark scroll-mt-24">
          <div className="cca-wrap">
            <p className="cca-kicker">BrainNet Technology</p>
            <h2 className="cca-h2">Connecting Data. Advancing Cognitive Care.</h2>
            <p className="cca-lead">
              BrainNet is CCA&apos;s research architecture for bringing sensor readings, cognitive assessments, and caregiver review into one monitoring path.
            </p>

            <ol className="mt-10 grid gap-3 md:grid-cols-4">
              {["Biomedical Sensors", "Cognitive Assessments", "BrainNet Analytics", "Caregiver & Healthcare Dashboards"].map(
                (step, index) => (
                  <li key={step} className="cca-card p-5">
                    <p className="text-sm font-semibold text-cyan-300">0{index + 1}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{step}</p>
                  </li>
                ),
              )}
            </ol>

            <div className="cca-card mt-8 overflow-x-auto bg-white p-4 text-slate-800 sm:p-6">
              <BrainNetDiagram />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="cca-card p-6">
                <h3 className="text-xl font-semibold text-white">Demonstrated prototype capabilities</h3>
                <ul className="mt-4 space-y-2 text-slate-200">
                  {BRAINNET_HIGHLIGHTS.filter((item) => !item.startsWith("Future") && item !== "Digital biomarker research").map(
                    (item) => (
                      <li key={item}>{item}</li>
                    ),
                  )}
                </ul>
              </div>
              <div className="cca-card p-6">
                <h3 className="text-xl font-semibold text-white">Future research objectives</h3>
                <ul className="mt-4 space-y-2 text-slate-200">
                  <li>Digital biomarker research</li>
                  <li>Future neuroimaging and blood biomarker integration</li>
                </ul>
                <p className="mt-4 text-sm text-slate-300">
                  CCA does not claim clinical diagnosis. Prototype outputs are intended to support observation and caregiver insight.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="research" className="scroll-mt-24">
          <div className="cca-stat-band px-5 py-16 sm:px-8">
            <div className="cca-wrap">
              <p className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-cyan-100">
                Preliminary CCA usability survey results
              </p>
              <h2 className="mt-3 text-center text-3xl font-semibold tracking-tight sm:text-4xl">
                Designed with Purpose. Evaluated by Users.
              </h2>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {SURVEY_STATS.map((stat) => (
                  <AnimatedSurveyStat key={stat.label} {...stat} />
                ))}
              </div>
              <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-blue-50">
                These figures describe preliminary usability feedback, not clinical outcomes. Survey sample size and
                methodology are not documented in the current project repository and are omitted here until the owner supplies them.
              </p>
              <div className="mt-8 flex justify-center">
                <a
                  href="#research-validation"
                  className="cca-btn cca-btn-light"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToId("research-validation");
                  }}
                >
                  See the Research
                </a>
              </div>
            </div>
          </div>

          <div className="cca-section bg-white">
            <div className="cca-wrap">
              <p className="cca-kicker">Expert and Community Feedback</p>
              <h2 className="cca-h2 text-[#0b1f3a]">Guided by Experts. Inspired by Families.</h2>
              <p className="cca-lead">
                Feedback below is drawn from the existing CCA user-insights content. Quotations are reproduced without changing their meaning.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {RESPONDENT_GROUPS.map((group) => (
                  <li key={group} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-center text-sm font-semibold text-slate-800">
                    {group}
                  </li>
                ))}
              </ul>

              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {EXPERT_PROFILES.map((expert) => (
                  <article key={expert.id} className="cca-card p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className="cca-placeholder flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                        aria-hidden
                      >
                        {expert.name
                          .split(" ")
                          .filter((part) => part[0] === part[0]?.toUpperCase())
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join("")}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{expert.name}</h3>
                        <p className="text-sm text-slate-600">{expert.role}</p>
                        <p className="mt-1 text-xs text-slate-500">Approved headshot not available in the repository.</p>
                      </div>
                    </div>
                    {expert.review ? (
                      <>
                        <p className="mt-4 text-base leading-relaxed text-slate-700">&ldquo;{expert.review.quote}&rdquo;</p>
                        <ul className="mt-3 space-y-1 text-sm text-slate-600">
                          {expert.review.lines.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p className="cca-placeholder mt-4 rounded-xl px-4 py-3 text-sm">
                        No approved quotation for Dr. Robert Kruse was found in the repository, so none is published here.
                      </p>
                    )}
                  </article>
                ))}
              </div>

              <div className="mt-12">
                <LandingTestimonials reviews={ALL_TESTIMONIALS} />
              </div>
            </div>
          </div>

          <div id="research-validation" className="cca-section cca-dark scroll-mt-24">
            <div className="cca-wrap">
              <p className="cca-kicker">Research and Validation</p>
              <h2 className="cca-h2">Where Innovation Meets Research.</h2>
              <p className="cca-lead">
                CCA&apos;s development combines biomedical sensing, interface evaluation, and professional feedback. The work below is prototype research, not clinical validation.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {RESEARCH_TOPICS.map((topic) => (
                  <li key={topic} className="cca-card px-5 py-4 text-lg text-white">
                    {topic}
                  </li>
                ))}
              </ul>
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                <figure className="cca-card overflow-hidden p-3">
                  <Image src="/models/hardware/myoware-2.0.png" alt="MyoWare 2.0 muscle sensor used in CCA EMG prototype evaluation" width={640} height={480} className="cca-photo" />
                  <figcaption className="px-2 py-3 text-sm text-slate-300">EMG sensor hardware used in prototype evaluation.</figcaption>
                </figure>
                <figure className="cca-card overflow-hidden p-3">
                  <Image src="/models/hardware/amg8833.png" alt="AMG8833 thermal sensor used in CCA thermal prototype evaluation" width={640} height={480} className="cca-photo" />
                  <figcaption className="px-2 py-3 text-sm text-slate-300">Thermal sensor hardware used in prototype evaluation.</figcaption>
                </figure>
                <figure className="cca-card overflow-hidden p-3">
                  <Image src="/models/hardware/raspberry-pi-4.png" alt="Raspberry Pi 4 board used with the CCA thermal sensor setup" width={640} height={480} className="cca-photo" />
                  <figcaption className="px-2 py-3 text-sm text-slate-300">Raspberry Pi 4 board used with the CCA thermal sensor setup.</figcaption>
                </figure>
              </div>
              <p className="mt-6 text-sm text-slate-300">
                Research graphs stored in the repository are synthetic demonstration artifacts and are not shown here as clinical evidence.
              </p>
              <a
                href="#research-validation"
                className="cca-btn mt-8 bg-white text-[#0b1f3a]"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToId("research-validation");
                }}
              >
                View Our Research
              </a>
            </div>
          </div>
        </section>

        <section id="impact" className="cca-section scroll-mt-24 bg-white">
          <div className="cca-wrap">
            <p className="cca-kicker">Awards and Recognition</p>
            <h2 className="cca-h2 text-[#0b1f3a]">Innovation Recognized.</h2>
            <div className="cca-card mt-8 flex flex-col items-center gap-6 p-8 text-center sm:flex-row sm:text-left">
              <div className="flex h-24 w-full max-w-xs items-center justify-center rounded-xl bg-[#0b1f3a] px-4 sm:w-56">
                <Image src="/images/CAClogo-white-letters-only.png" alt="Congressional App Challenge" width={220} height={80} className="h-auto w-full object-contain" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-[#0b1f3a]">2025 Congressional App Challenge</h3>
                <p className="mt-2 text-lg text-slate-600">
                  Cognitive Care Assistant won the 2025 Congressional App Challenge for Florida&apos;s District 17.
                </p>
                <a
                  href="https://www.congressionalappchallenge.us/25-FL17/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-blue-700 underline underline-offset-2"
                >
                  View the Congressional App Challenge listing
                </a>
              </div>
            </div>

            <div className="mt-16">
              <p className="cca-kicker">Conrad Challenge Innovation Video</p>
              <h2 className="cca-h2 text-[#0b1f3a]">See Cognitive Care Assistant in Action.</h2>
              <p className="cca-lead">
                A short introduction to the CCA software platform and prototype hardware. The final Conrad Challenge video URL is not yet available.
              </p>
              <button
                type="button"
                className="relative mt-8 flex min-h-[280px] w-full flex-col items-center justify-center overflow-hidden rounded-[1.6rem] bg-[#071428] px-6 py-16 text-center sm:min-h-[360px]"
                onClick={() => setVideoOpen(true)}
                aria-label="Play innovation video placeholder"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl text-[#0b1f3a]">
                  ▶
                </span>
                <span className="mt-5 text-lg font-medium text-white">Conrad Challenge Innovation Video</span>
                <span className="mt-2 max-w-md text-sm text-slate-300">Placeholder until the final video URL is available.</span>
              </button>
              {videoOpen && (
                <p className="cca-placeholder mt-4 rounded-xl px-4 py-3 text-sm">
                  Placeholder: the Conrad Challenge Innovation Video will appear here when the final URL is provided.
                </p>
              )}
            </div>
          </div>
        </section>

        <section id="team" className="cca-section scroll-mt-24">
          <div className="cca-wrap">
            <p className="cca-kicker">Meet the Founders</p>
            <h2 className="cca-h2 text-[#0b1f3a]">Engineering with Purpose.</h2>
            <p className="cca-lead">
              Corbin Craig and Connor Craig are the student innovators behind Cognitive Care Assistant. They are developing technology that addresses real-world healthcare challenges.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {[
                {
                  name: "Corbin Craig",
                  bio: "Corbin Craig is a creator of Cognitive Care Assistant, winner of the 2025 Congressional App Challenge for Florida District 17. His documented interests include health technology, dementia care, EMG monitoring, and thermal health monitoring.",
                },
                {
                  name: "Connor Craig",
                  bio: "Connor Craig is a co-author of Cognitive Care Assistant and is listed with Corbin Craig as a creator of the platform. A longer approved biography was not available in the repository.",
                },
              ].map((founder) => (
                <article key={founder.name} className="cca-card p-6">
                  <div className="cca-placeholder mb-4 flex h-28 w-28 items-center justify-center rounded-2xl text-xl font-semibold">
                    {founder.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                  <h3 className="text-2xl font-semibold text-[#0b1f3a]">{founder.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">Approved photograph not available in the repository.</p>
                  <p className="mt-4 text-base leading-relaxed text-slate-700">{founder.bio}</p>
                </article>
              ))}
            </div>
            <div className="cca-card mt-8 p-6">
              <h3 className="text-xl font-semibold text-[#0b1f3a]">Inspiration</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                We created the Cognitive Care Assistant because dementia has touched our own families, and we&apos;ve seen firsthand the challenges it brings. With the Cognitive Care Assistant, our goal is to create a safe, supportive space that helps people hold on to their independence, stay healthy, and feel cared for.
              </p>
            </div>
          </div>
        </section>

        <section className="cca-section bg-white" aria-labelledby="customers-heading">
          <div className="cca-wrap">
            <p className="cca-kicker">Customers and path forward</p>
            <h2 id="customers-heading" className="cca-h2 text-[#0b1f3a]">
              Built for the people around dementia care.
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <article className="cca-card p-6">
                <h3 className="text-xl font-semibold">Target customers</h3>
                <p className="mt-3 text-slate-600">
                  Individuals living with mild-to-moderate cognitive decline, family and professional caregivers, and clinicians or researchers reviewing longitudinal observations.
                </p>
              </article>
              <article className="cca-card p-6">
                <h3 className="text-xl font-semibold">Value proposition</h3>
                <p className="mt-3 text-slate-600">
                  CCA brings daily checks, reminders, cognitive engagement, photo reminiscence, and prototype sensor visualization into one connected platform for patients and caregivers.
                </p>
              </article>
              <article className="cca-card p-6">
                <h3 className="text-xl font-semibold">Commercialization</h3>
                <p className="mt-3 text-slate-600">
                  CCA is currently a web application. Project documentation states that sensor hardware is user-provided and that CCA does not ship physical devices. No pricing, partnership, or clinical-market claims are established in the repository.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="cca-section cca-dark">
          <div className="cca-wrap text-center">
            <h2 className="cca-h2">Together, We Can Transform Cognitive Care.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-200">
              Building a more connected, compassionate, and informed future for individuals living with dementia and the people who care for them.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href={SIGN_IN_HREF} className="cca-btn cca-btn-light">
                Explore CCA
              </Link>
              <a
                href="#research"
                className="cca-btn border border-white/30 text-white"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToId("research");
                }}
              >
                View Our Research
              </a>
              <Link href={SIGN_IN_HREF} className="cca-btn bg-[#2563eb] text-white">
                Sign In
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center text-sm text-slate-500">
        <span className="inline-flex items-center justify-center gap-2">
          <Image src="/digital_brain.png" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
          Cognitive Care Assistant · Prototype digital health platform · Not a diagnostic medical device
        </span>
      </footer>
    </div>
  );
}
