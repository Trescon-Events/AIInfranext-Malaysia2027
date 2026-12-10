"use client";

import React, { useEffect, useRef, useState } from "react";

export default function WhyMalaysiaForces() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [capitalVal, setCapitalVal] = useState("91.8");
  const [loadVal, setLoadVal] = useState("850");

  // Smooth quintic ease-out counter rollup when scrolled into view (never freezes at 0)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let animated = false;
    let rafId = 0;

    const runCounterAnimation = () => {
      if (animated) return;
      animated = true;
      const duration = 1600;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 5);

        if (progress < 1) {
          setCapitalVal((ease * 91.8).toFixed(1));
          setLoadVal(String(Math.floor(ease * 850)));
          rafId = requestAnimationFrame(tick);
        } else {
          setCapitalVal("91.8");
          setLoadVal("850");
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !animated) {
              runCounterAnimation();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
      return () => {
        observer.disconnect();
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    const timer = setTimeout(runCounterAnimation, 400);
    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Scoped memory-efficient ambient telemetry particles inside the section
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = sectionRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = container.clientWidth || window.innerWidth);
    let h = (canvas.height = container.clientHeight || 720);

    const handleResize = () => {
      w = canvas.width = container.clientWidth || window.innerWidth;
      h = canvas.height = container.clientHeight || 720;
    };

    window.addEventListener("resize", handleResize);

    const dots = Array.from({ length: 30 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
    }));

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(46, 232, 209, 0.4)";
        ctx.fill();
      });
      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} className="wmwn-section">
      <canvas ref={canvasRef} className="wmwn-ambient-canvas" aria-hidden="true" />

      <div className="container">
        <div className="wmwn-executive-frame">
          {/* Headline */}
          <div className="wmwn-headline-group">
            <h2 className="wmwn-title-primary">Why Malaysia, Why Now: 4 Forces Converging</h2>
            <p className="wmwn-title-sub">
              The structural inflection point turning digital infrastructure capacity into enterprise production AI.
            </p>
          </div>

          {/* 4 Quadrants */}
          <div className="wmwn-grid-quadrants">
            {/* 01: INSTITUTIONAL MANDATE */}
            <div className="wmwn-glass-card">
              <div className="wmwn-card-content">
                <div className="wmwn-card-badge-row">
                  <span className="wmwn-index-tag">01</span>
                  <span className="wmwn-pillar-category">Institutional Mandate</span>
                </div>
                <div className="wmwn-pillar-tagline">Policy Execution &amp; Governance</div>

                <ul className="wmwn-bullet-stack">
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>National AI Action Plan:</strong> Concrete execution roadmap from 2026–2030.
                    </div>
                  </li>
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>AI Malaysia Berhad:</strong> Lead national agency under the Ministry of Digital.
                    </div>
                  </li>
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>Cyber Security Act 2024:</strong> Enforceable NCII compliance and audit standards.
                    </div>
                  </li>
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>National Cloud Policy (NCCP):</strong> Clear rules for sovereign and hybrid workloads.
                    </div>
                  </li>
                </ul>
              </div>

              <div className="wmwn-card-art-box" aria-hidden="true">
                <div className="wmwn-shield-stage">
                  <div className="wmwn-gyro-ring wmwn-gyro-1"></div>
                  <div className="wmwn-gyro-ring wmwn-gyro-2"></div>
                  <svg className="wmwn-shield-icon" viewBox="0 0 24 24">
                    <path d="M12 2L4 5V11.5C4 16.5 7.5 20.8 12 22C16.5 20.8 20 16.5 20 11.5V5L12 2Z" />
                    <path d="M9 12L11 14L15 10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 02: CAPITAL UNDER BUILD */}
            <div className="wmwn-glass-card">
              <div className="wmwn-card-content">
                <div className="wmwn-card-badge-row">
                  <span className="wmwn-index-tag">02</span>
                  <span className="wmwn-pillar-category">Capital Under Build</span>
                </div>
                <div className="wmwn-pillar-tagline">MIDA Approved Investment Inflow</div>

                <div className="wmwn-metric-rollup">
                  <span className="wmwn-unit">US$</span>
                  <span>{capitalVal}</span>
                  <span className="wmwn-unit">B</span>
                </div>
                <div className="wmwn-metric-sublabel">Total DC Approvals (2021 – 1H 2026)</div>

                <ul className="wmwn-bullet-stack">
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>US$22.8B:</strong> Approved in 1H 2026 alone.
                    </div>
                  </li>
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>44% of total:</strong> Concentrated in cloud &amp; data centres.
                    </div>
                  </li>
                </ul>
              </div>

              <div className="wmwn-card-art-box" aria-hidden="true">
                <div className="wmwn-surge-stage">
                  <svg className="wmwn-surge-svg" viewBox="0 0 130 90" fill="none">
                    <defs>
                      <linearGradient id="wmwnSurgeArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00D2EE" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#0047FF" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <line x1="8" y1="80" x2="125" y2="80" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    <line x1="8" y1="50" x2="125" y2="50" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <line x1="8" y1="20" x2="125" y2="20" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <path d="M 8 72 Q 40 68, 70 42 T 120 14 L 120 80 L 8 80 Z" fill="url(#wmwnSurgeArea)" />
                    <path className="wmwn-surge-stroke" d="M 8 72 Q 40 68, 70 42 T 120 14" stroke="#2EE8D1" strokeWidth="2.8" fill="none" />
                    <circle className="wmwn-surge-dot" cx="120" cy="14" r="4" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 03: UTILITY & DENSITY */}
            <div className="wmwn-glass-card">
              <div className="wmwn-card-content">
                <div className="wmwn-card-badge-row">
                  <span className="wmwn-index-tag">03</span>
                  <span className="wmwn-pillar-category">Utility &amp; Thermal Density</span>
                </div>
                <div className="wmwn-pillar-tagline">Power Infrastructure &amp; Liquid Cooling</div>

                <div className="wmwn-metric-rollup">
                  <span>{loadVal}</span> <span className="wmwn-unit">MW</span>
                </div>
                <div className="wmwn-metric-sublabel">Actual Live Load (18.8% of Pipeline)</div>

                <ul className="wmwn-bullet-stack">
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>4.5GW contracted pipeline:</strong> 35 projects in system (TNB 2025).
                    </div>
                  </li>
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>40kW–100kW+ racks:</strong> Accelerating liquid cooling transitions.
                    </div>
                  </li>
                </ul>
              </div>

              <div className="wmwn-card-art-box" aria-hidden="true">
                <div className="wmwn-plasma-stage">
                  <div className="wmwn-plasma-labels">
                    <span className="wmwn-live-tag">850MW Live</span>
                    <span className="wmwn-pipe-tag">4.5GW Pipe</span>
                  </div>
                  <div className="wmwn-plasma-tube">
                    <div className="wmwn-plasma-active"></div>
                    <div className="wmwn-plasma-unlit"></div>
                  </div>
                  <div className="wmwn-plasma-meta">
                    <span>Live: 18.8%</span>
                    <span>Unutilised: 81.2%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 04: INDUSTRIAL DEMAND */}
            <div className="wmwn-glass-card">
              <div className="wmwn-card-content">
                <div className="wmwn-card-badge-row">
                  <span className="wmwn-index-tag">04</span>
                  <span className="wmwn-pillar-category">Industrial Demand</span>
                </div>
                <div className="wmwn-pillar-tagline">Semiconductor &amp; Smart Manufacturing</div>

                <ul className="wmwn-bullet-stack">
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>National Semiconductor Strategy:</strong> Advanced OSAT packaging clusters.
                    </div>
                  </li>
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>3,000 Smart Factories:</strong> MITI target generating compute demand by 2030.
                    </div>
                  </li>
                  <li className="wmwn-bullet-item">
                    <span className="wmwn-bullet-dot"></span>
                    <div className="wmwn-bullet-text">
                      <strong>GPU-as-a-Service:</strong> Immediate enterprise demand for production AI.
                    </div>
                  </li>
                </ul>
              </div>

              <div className="wmwn-card-art-box" aria-hidden="true">
                <div className="wmwn-chip-stage">
                  <svg className="wmwn-chip-svg" viewBox="0 0 100 100" fill="none">
                    <rect className="wmwn-chip-pulse" x="22" y="22" width="56" height="56" rx="10" stroke="#00D2EE" strokeWidth="1.5" opacity="0.6" />
                    <rect x="22" y="22" width="56" height="56" rx="8" fill="#040D26" stroke="#2EE8D1" strokeWidth="2" />
                    <rect x="36" y="36" width="28" height="28" rx="4" fill="#07183D" stroke="#00D2EE" strokeWidth="1.5" />
                    <circle cx="50" cy="50" r="4" fill="#2EE8D1" />
                    <line x1="34" y1="10" x2="34" y2="22" stroke="#2EE8D1" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="50" y1="6" x2="50" y2="22" stroke="#00D2EE" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="66" y1="10" x2="66" y2="22" stroke="#2EE8D1" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="34" y1="78" x2="34" y2="90" stroke="#2EE8D1" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="50" y1="78" x2="50" y2="94" stroke="#00D2EE" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="66" y1="78" x2="66" y2="90" stroke="#2EE8D1" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="10" y1="34" x2="22" y2="34" stroke="#2EE8D1" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="6" y1="50" x2="22" y2="50" stroke="#00D2EE" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="10" y1="66" x2="22" y2="66" stroke="#2EE8D1" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="78" y1="34" x2="90" y2="34" stroke="#2EE8D1" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="78" y1="50" x2="94" y2="50" stroke="#00D2EE" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                    <line x1="78" y1="66" x2="90" y2="66" stroke="#2EE8D1" strokeWidth="2" strokeLinecap="round" className="wmwn-pin-pulse" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Banner */}
          <div className="wmwn-footer-banner">
            <div className="wmwn-footer-takeaway">
              <strong>The infrastructure pipeline is built.</strong> The mandate now is{" "}
              <span>deployment economics and enterprise workload execution.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
