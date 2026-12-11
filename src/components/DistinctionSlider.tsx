"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";

interface DistinctionItem {
  num: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const DISTINCTIONS: DistinctionItem[] = [
  {
    num: "01",
    title: "Not a general AI adoption conference",
    desc: "The issue is not whether enterprises should use AI. It is what infrastructure must be engineered, powered and secured to deploy it in production.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.75" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Not a data centre real-estate showcase",
    desc: "Facilities, power and cooling are evaluated strictly as they relate to AI workload density and enterprise demand, not as passive property assets.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
        <circle cx="7" cy="17" r="1" fill="currentColor" stroke="none" />
        <path d="M11 7h6M11 17h3M17.5 15l-1.5 2h2l-1.5 2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Not a policy advocacy lobby",
    desc: "Government participate as vital ecosystem partners. The summit does not lobby for specific commercial regulatory outcomes.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-5 9 5" />
        <path d="M4 9h16M5 19h14M3 21h18" />
        <path d="M6.5 9v10M10.5 9v10M13.5 9v10M17.5 9v10" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Not an uncapped vendor exhibition",
    desc: "Editorial control of the agenda sits strictly with Trescon. Sponsor speaking positions are capped to protect agenda independence.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l7 3v5c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-3z" />
        <path d="M9.5 12l1.8 1.8L15 10" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Not a general consumer crowd",
    desc: "Delegate qualification is strictly enforced. Verified executive relevance is the only metric.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9.5" cy="8" r="3.5" />
        <path d="M3.5 19a6 6 0 0 1 12 0" />
        <circle cx="17.5" cy="15.5" r="3.5" />
        <path d="M16.2 15.5l.9.9 1.7-1.8" />
      </svg>
    ),
  },
];

export default function DistinctionSlider() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeStop, setActiveStop] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  const totalStops = Math.max(1, DISTINCTIONS.length - visibleCount + 1);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const width = window.innerWidth;
    const vis = width <= 640 ? 1 : width <= 1024 ? 2 : 3;
    setVisibleCount(vis);

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const currentScroll = el.scrollLeft;

    setCanPrev(currentScroll > 4);
    setCanNext(currentScroll < maxScroll - 4);
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, currentScroll / maxScroll)) : 0;
    setScrollProgress(progress);

    const stops = Math.max(1, DISTINCTIONS.length - vis + 1);
    const firstCard = el.querySelector<HTMLElement>(".distinction-card");
    const step = firstCard ? firstCard.offsetWidth + 20 : 360;
    const computedStop =
      maxScroll > 0 && currentScroll >= maxScroll - 6
        ? stops - 1
        : Math.min(stops - 1, Math.max(0, Math.round(currentScroll / step)));
    setActiveStop(computedStop);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollToStop = (stopIdx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.min(totalStops - 1, Math.max(0, stopIdx));
    const cards = el.querySelectorAll<HTMLElement>(".distinction-card");
    const target = cards[clamped];
    if (!target) return;
    el.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
  };

  const scrollByStep = (direction: -1 | 1) => {
    scrollToStop(activeStop + direction);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    startXRef.current = e.pageX - el.offsetLeft;
    startScrollLeftRef.current = el.scrollLeft;
    el.classList.add("is-dragging");
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startXRef.current) * 1.25;
    el.scrollLeft = startScrollLeftRef.current - walk;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
    trackRef.current?.classList.remove("is-dragging");
  };

  const rangeStart = activeStop + 1;
  const rangeEnd = Math.min(DISTINCTIONS.length, activeStop + visibleCount);
  const counterLabel =
    visibleCount > 1
      ? `0${rangeStart}–0${rangeEnd}`
      : `0${rangeStart}`;

  return (
    <section className="section section-wash distinction-section">
      <div className="container">
        <div className="distinction-header">
          <div className="distinction-heading-col">
            <h2>The distinction we are drawing</h2>
            <p className="distinction-lead">
              AI InfraNext enforces strict editorial boundaries to preserve actionable executive value.
            </p>
          </div>

          <div className="distinction-controls" aria-label="Slider navigation">
            <span className="distinction-counter" aria-live="polite">
              {counterLabel} <span className="distinction-counter-sep">/</span> 0{DISTINCTIONS.length}
            </span>
            <button
              type="button"
              className="distinction-nav-btn"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
              aria-label="Previous boundary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className="distinction-nav-btn"
              onClick={() => scrollByStep(1)}
              disabled={!canNext}
              aria-label="Next boundary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="distinction-slider-shell">
          <div
            ref={trackRef}
            className="distinction-track"
            onScroll={updateScrollState}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            role="region"
            aria-label="Editorial boundaries slider"
          >
            {DISTINCTIONS.map((item) => (
              <article key={item.num} className="distinction-card">
                <div className="distinction-card-bar" aria-hidden="true"></div>
                <div className="distinction-card-head">
                  <div className="distinction-icon" aria-hidden="true">
                    {item.icon}
                  </div>
                  <span className="distinction-num">{item.num}</span>
                </div>
                <h3 className="distinction-card-title">{item.title}</h3>
                <p className="distinction-card-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="distinction-footer">
          <div className="distinction-dots" role="tablist" aria-label="Slider pages">
            {Array.from({ length: totalStops }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={activeStop === idx}
                aria-label={`Slide position ${idx + 1} of ${totalStops}`}
                className={`distinction-dot ${activeStop === idx ? "active" : ""}`}
                onClick={() => scrollToStop(idx)}
              />
            ))}
          </div>

          <div className="distinction-progress-track" aria-hidden="true">
            <div
              className="distinction-progress-fill"
              style={{ width: `${Math.max(25, Math.round(scrollProgress * 75 + 25))}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
