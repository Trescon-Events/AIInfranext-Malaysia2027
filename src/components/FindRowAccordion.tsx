"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface Track {
  id: string;
  category: string;
  buyers: string[];
  signalTag: string;
}

const tracks: Track[] = [
  {
    id: "01",
    category: "AI compute and AI cloud",
    buyers: ["Heads of AI", "Platform engineering", "CTOs", "Enterprise architects", "Data centre operators"],
    signalTag: "COMPUTE FABRIC // GPU CLUSTERS",
  },
  {
    id: "02",
    category: "Hyperscale and cloud",
    buyers: ["CIOs", "CTOs", "Heads of cloud", "Regulated-sector technology leaders", "Government agencies"],
    signalTag: "CLOUD REGIONS // HYBRID MESH",
  },
  {
    id: "03",
    category: "Data centres",
    buyers: ["Hyperscalers", "AI cloud providers", "Enterprise infrastructure heads", "Infrastructure capital"],
    signalTag: "HIGH-DENSITY HALLS // CAMPUS SCALE",
  },
  {
    id: "04",
    category: "Networking and connectivity",
    buyers: ["Heads of infrastructure", "Telecom leaders", "Subsea network developers", "Interconnect teams"],
    signalTag: "OPTICAL BACKHAUL // SUBSEA & DCI",
  },
  {
    id: "05",
    category: "Cybersecurity",
    buyers: ["CISOs", "Heads of risk/GRC", "Security architects", "Disaster recovery and compliance leaders"],
    signalTag: "ZERO TRUST // CYBER ACT 2024",
  },
  {
    id: "06",
    category: "Private cloud and HCI",
    buyers: ["Regulated-sector technology leaders", "Financial architects", "Sovereign cloud decision-makers"],
    signalTag: "SOVEREIGN VAULT // PDPA RESIDENCY",
  },
  {
    id: "07",
    category: "Power and cooling",
    buyers: ["Data centre developers", "Grid engineers", "Energy transition planners", "Infrastructure investors"],
    signalTag: "THERMAL FLOW // 40kW–100kW+ RACKS",
  },
  {
    id: "08",
    category: "Systems integration",
    buyers: ["CEOs", "CIOs", "Chief digital officers", "Enterprise transformation programme directors"],
    signalTag: "ORCHESTRATION // ENTERPRISE BUS",
  },
  {
    id: "09",
    category: "Capital and finance",
    buyers: ["Campus developers", "Utility providers", "State investment agencies", "Sovereign wealth funds"],
    signalTag: "PROJECT FINANCE // INFRA CAPITAL",
  },
];

function TrackSchematic({ id }: { id: string }) {
  switch (id) {
    case "01":
      // GPU Cluster Matrix & Tensor Interconnect
      return (
        <svg className="mm-schematic-svg" viewBox="0 0 560 150" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="mmGrad01" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0047FF" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#2EE8D1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00D2EE" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {[70, 175, 280, 385, 490].map((cx, i) => (
            <g key={cx}>
              <rect
                x={cx - 32}
                y="42"
                width="64"
                height="64"
                rx="10"
                fill="rgba(7, 21, 47, 0.72)"
                stroke={i === 2 ? "#2EE8D1" : "rgba(0, 210, 238, 0.35)"}
                strokeWidth={i === 2 ? "1.6" : "1"}
              />
              <rect
                x={cx - 16}
                y="58"
                width="32"
                height="32"
                rx="5"
                fill="rgba(0, 180, 197, 0.12)"
                stroke="rgba(46, 232, 209, 0.55)"
                strokeWidth="1"
              />
              <circle cx={cx} cy="74" r="3.5" fill="#2EE8D1" className="mm-svg-pulse" />
            </g>
          ))}
          <path d="M102 74 H143 M207 74 H248 M312 74 H353 M417 74 H458" stroke="url(#mmGrad01)" strokeWidth="2" strokeDasharray="6 5" className="mm-svg-flow" />
          <path d="M70 42 V24 H490 V42" stroke="rgba(0, 210, 238, 0.28)" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M70 106 V126 H490 V106" stroke="rgba(46, 232, 209, 0.25)" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      );

    case "02":
      // Hyperscale & Multi-Region Orbital Cloud Mesh
      return (
        <svg className="mm-schematic-svg" viewBox="0 0 560 150" fill="none" aria-hidden="true">
          <ellipse cx="280" cy="76" rx="205" ry="48" stroke="rgba(0, 210, 238, 0.22)" strokeWidth="1" strokeDasharray="5 5" />
          <ellipse cx="280" cy="76" rx="130" ry="34" stroke="rgba(46, 232, 209, 0.35)" strokeWidth="1.2" />
          <path
            d="M242 92 H324 C340 92 350 81 350 69 C350 58 341 48 329 47 C324 31 309 21 290 21 C268 21 251 36 248 56 C235 58 225 68 225 80 C225 87 232 92 242 92 Z"
            fill="rgba(7, 21, 47, 0.8)"
            stroke="#2EE8D1"
            strokeWidth="1.6"
          />
          {[
            [92, 66],
            [156, 110],
            [408, 108],
            [468, 64],
          ].map(([x, y], idx) => (
            <g key={idx}>
              <line x1={x} y1={y} x2="280" y2="66" stroke="rgba(46, 232, 209, 0.32)" strokeWidth="1.2" strokeDasharray="5 4" className="mm-svg-flow" />
              <circle cx={x} cy={y} r="7" fill="#07152F" stroke="#00D2EE" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="2.5" fill="#2EE8D1" className="mm-svg-pulse" />
            </g>
          ))}
        </svg>
      );

    case "03":
      // High-Density Data Centre Rack Array
      return (
        <svg className="mm-schematic-svg" viewBox="0 0 560 150" fill="none" aria-hidden="true">
          {[80, 160, 240, 320, 400, 480].map((x, idx) => (
            <g key={x}>
              <rect
                x={x - 24}
                y="24"
                width="48"
                height="102"
                rx="7"
                fill="rgba(7, 21, 47, 0.8)"
                stroke={idx === 2 || idx === 3 ? "#2EE8D1" : "rgba(0, 210, 238, 0.32)"}
                strokeWidth="1.2"
              />
              {[38, 56, 74, 92, 110].map((y, rIdx) => (
                <g key={y}>
                  <line x1={x - 14} y1={y} x2={x + 6} y2={y} stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />
                  <circle
                    cx={x + 14}
                    cy={y}
                    r="2"
                    fill={(idx + rIdx) % 2 === 0 ? "#2EE8D1" : "#00D2EE"}
                    className={(idx + rIdx) % 3 === 0 ? "mm-svg-pulse" : undefined}
                  />
                </g>
              ))}
            </g>
          ))}
          <line x1="40" y1="134" x2="520" y2="134" stroke="rgba(46, 232, 209, 0.35)" strokeWidth="1.5" strokeDasharray="8 6" className="mm-svg-flow" />
        </svg>
      );

    case "04":
      // Optical Backhaul & Subsea Fibre Constellation
      return (
        <svg className="mm-schematic-svg" viewBox="0 0 560 150" fill="none" aria-hidden="true">
          <path d="M36 108 Q 160 18, 280 78 T 524 44" stroke="#2EE8D1" strokeWidth="2" strokeDasharray="8 5" className="mm-svg-flow" />
          <path d="M36 52 Q 190 132, 330 62 T 524 106" stroke="#00D2EE" strokeWidth="1.5" strokeOpacity="0.65" strokeDasharray="6 6" className="mm-svg-flow-rev" />
          <path d="M72 80 Q 280 28, 488 80" stroke="#0047FF" strokeWidth="1.4" strokeOpacity="0.7" />
          {[
            [56, 98],
            [168, 54],
            [280, 78],
            [396, 66],
            [504, 52],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="13" stroke="rgba(46, 232, 209, 0.25)" strokeWidth="1" />
              <circle cx={cx} cy={cy} r="5.5" fill="#07152F" stroke="#2EE8D1" strokeWidth="1.6" />
              <circle cx={cx} cy={cy} r="2.2" fill="#FFFFFF" className="mm-svg-pulse" />
            </g>
          ))}
        </svg>
      );

    case "05":
      // Zero-Trust Security Perimeter Shield
      return (
        <svg className="mm-schematic-svg" viewBox="0 0 560 150" fill="none" aria-hidden="true">
          <circle cx="280" cy="75" r="58" stroke="rgba(0, 210, 238, 0.25)" strokeWidth="1" strokeDasharray="6 5" className="mm-svg-spin" />
          <circle cx="280" cy="75" r="42" stroke="rgba(46, 232, 209, 0.45)" strokeWidth="1.3" strokeDasharray="16 8" className="mm-svg-spin-rev" />
          <path
            d="M280 34 L310 46 V73 C310 92 297 107 280 114 C263 107 250 92 250 73 V46 L280 34 Z"
            fill="rgba(7, 21, 47, 0.85)"
            stroke="#2EE8D1"
            strokeWidth="1.8"
          />
          <path d="M269 75 L277 83 L293 66" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="60" y1="75" x2="210" y2="75" stroke="rgba(46, 232, 209, 0.35)" strokeWidth="1.2" strokeDasharray="5 5" className="mm-svg-flow" />
          <line x1="350" y1="75" x2="500" y2="75" stroke="rgba(46, 232, 209, 0.35)" strokeWidth="1.2" strokeDasharray="5 5" className="mm-svg-flow-rev" />
        </svg>
      );

    case "06":
      // Private Cloud & Sovereign HCI Layered Stack
      return (
        <svg className="mm-schematic-svg" viewBox="0 0 560 150" fill="none" aria-hidden="true">
          <path d="M280 22 L405 56 L280 90 L155 56 Z" fill="rgba(46, 232, 209, 0.12)" stroke="#2EE8D1" strokeWidth="1.6" />
          <path d="M155 78 L280 112 L405 78" stroke="#00D2EE" strokeWidth="1.5" strokeOpacity="0.8" />
          <path d="M155 100 L280 134 L405 100" stroke="#0047FF" strokeWidth="1.5" strokeOpacity="0.8" />
          <circle cx="280" cy="56" r="6" fill="#2EE8D1" className="mm-svg-pulse" />
          <line x1="80" y1="56" x2="145" y2="56" stroke="rgba(46, 232, 209, 0.35)" strokeWidth="1.2" strokeDasharray="4 4" className="mm-svg-flow" />
          <line x1="415" y1="56" x2="480" y2="56" stroke="rgba(46, 232, 209, 0.35)" strokeWidth="1.2" strokeDasharray="4 4" className="mm-svg-flow" />
        </svg>
      );

    case "07":
      // Power & Liquid Cooling Thermal Wave
      return (
        <svg className="mm-schematic-svg" viewBox="0 0 560 150" fill="none" aria-hidden="true">
          <path d="M40 94 C 110 34, 170 124, 240 68 C 310 14, 380 122, 520 56" stroke="#2EE8D1" strokeWidth="2.2" strokeDasharray="9 5" className="mm-svg-flow" />
          <path d="M40 110 C 125 60, 195 130, 280 82 C 365 36, 430 114, 520 74" stroke="#0047FF" strokeWidth="1.8" strokeOpacity="0.75" />
          <circle cx="280" cy="75" r="28" fill="rgba(7, 21, 47, 0.85)" stroke="#00D2EE" strokeWidth="1.5" />
          <path d="M284 55 L268 78 H280 L276 96 L293 72 H281 L284 55 Z" fill="#2EE8D1" className="mm-svg-pulse" />
        </svg>
      );

    case "08":
      // Systems Integration Orchestration Hubs
      return (
        <svg className="mm-schematic-svg" viewBox="0 0 560 150" fill="none" aria-hidden="true">
          <circle cx="280" cy="75" r="24" fill="rgba(7, 21, 47, 0.88)" stroke="#2EE8D1" strokeWidth="1.8" />
          <circle cx="280" cy="75" r="7" fill="#2EE8D1" className="mm-svg-pulse" />
          {[
            [110, 42],
            [110, 108],
            [450, 42],
            [450, 108],
          ].map(([x, y], idx) => (
            <g key={idx}>
              <path
                d={`M ${x} ${y} H ${x < 280 ? 210 : 350} L 280 75`}
                stroke="rgba(0, 210, 238, 0.45)"
                strokeWidth="1.4"
                strokeDasharray="6 4"
                className="mm-svg-flow"
              />
              <rect x={x - 16} y={y - 12} width="32" height="24" rx="6" fill="#07152F" stroke="#00D2EE" strokeWidth="1.3" />
              <circle cx={x} cy={y} r="3" fill="#2EE8D1" />
            </g>
          ))}
        </svg>
      );

    default:
      // 09 · Capital & Infrastructure Deployment Curve
      return (
        <svg className="mm-schematic-svg" viewBox="0 0 560 150" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="mmCapArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2EE8D1" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0047FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="48" y1="122" x2="512" y2="122" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="48" y1="84" x2="512" y2="84" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
          <line x1="48" y1="46" x2="512" y2="46" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
          <path d="M56 114 Q 168 108, 268 78 T 496 28 L 496 122 L 56 122 Z" fill="url(#mmCapArea)" />
          <path d="M56 114 Q 168 108, 268 78 T 496 28" stroke="#2EE8D1" strokeWidth="2.4" fill="none" />
          {[
            [140, 103],
            [268, 78],
            [388, 50],
            [496, 28],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx === 3 ? 5.5 : 4} fill={idx === 3 ? "#FFFFFF" : "#2EE8D1"} className={idx === 3 ? "mm-svg-pulse" : undefined} />
          ))}
        </svg>
      );
  }
}

export default function FindRowAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: -999, y: -999, active: false });
  const pulseRef = useRef<Array<{ x: number; y: number; r: number; maxR: number; alpha: number }>>([]);
  const current = tracks[activeIndex];

  const triggerPulse = (x?: number, y?: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const cx = x ?? stage.clientWidth * 0.55;
    const cy = y ?? stage.clientHeight * 0.55;
    pulseRef.current.push({
      x: cx,
      y: cy,
      r: 8,
      maxR: Math.max(stage.clientWidth, stage.clientHeight) * 0.72,
      alpha: 0.45,
    });
  };

  // Trigger a fresh telemetry pulse whenever the active track changes
  useEffect(() => {
    triggerPulse();
  }, [activeIndex]);

  // Interactive neural / compute mesh canvas inside the right-side card
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = stageRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = container.clientWidth || 640;
      h = container.clientHeight || 480;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const nodeCount = 34;
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * (w || 640),
      y: Math.random() * (h || 480),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.2,
    }));

    let rafId = 0;
    const linkDist = 135;
    const cursorDist = 175;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Draw expanding sonar telemetry pulses
      for (let i = pulseRef.current.length - 1; i >= 0; i--) {
        const p = pulseRef.current[i];
        p.r += 5.5;
        p.alpha *= 0.962;
        if (p.alpha < 0.015 || p.r > p.maxR) {
          pulseRef.current.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(46, 232, 209, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      const ptr = pointerRef.current;

      // Update nodes & draw node-to-node links
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 10 || n.x > w - 10) n.vx *= -1;
        if (n.y < 10 || n.y > h - 10) n.vy *= -1;

        // Subtle attraction toward active cursor
        if (ptr.active) {
          const dx = ptr.x - n.x;
          const dy = ptr.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < cursorDist && dist > 18) {
            n.x += (dx / dist) * 0.35;
            n.y += (dy / dist) * 0.35;
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < linkDist) {
            const opacity = (1 - d / linkDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(0, 210, 238, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Draw cursor-to-node interactive tether lines
        if (ptr.active) {
          const dPtr = Math.hypot(n.x - ptr.x, n.y - ptr.y);
          if (dPtr < cursorDist) {
            const opacity = (1 - dPtr / cursorDist) * 0.55;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(ptr.x, ptr.y);
            ctx.strokeStyle = `rgba(46, 232, 209, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        // Render node glow
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(46, 232, 209, 0.65)";
        ctx.fill();
      }

      // Subtle cursor beacon node
      if (ptr.active) {
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "#2EE8D1";
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = { x, y, active: true };
    el.style.setProperty("--mm-mx", `${x}px`);
    el.style.setProperty("--mm-my", `${y}px`);
  };

  const handleStageMouseLeave = () => {
    pointerRef.current.active = false;
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    triggerPulse(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleMouseEnterTab = (idx: number) => {
    if (typeof window !== "undefined" && window.innerWidth > 920 && activeIndex !== idx) {
      setActiveIndex(idx);
    }
  };

  return (
    <section className="mm-section-outer">
      <div className="container">
        <div className="mm-matchmaker-section">
          <div className="mm-section-header">
            <span className="mm-kicker">Commercial Alignment</span>
            <h2 className="mm-section-title">Map your solution to active buyers</h2>
            <p className="mm-section-subtitle">
              Select your technology category to view the exact procurement committees and decision-makers you will engage on the floor.
            </p>
          </div>

          <div className="mm-console-grid">
            {/* Left: 9 Solution Provider Categories */}
            <div className="mm-provider-list" role="tablist" aria-label="Solution provider categories">
              {tracks.map((track, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`mm-provider-tab ${isActive ? "active" : ""}`}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => handleMouseEnterTab(idx)}
                  >
                    <span>{track.category}</span>
                    <span className="mm-tab-arrow" aria-hidden="true">→</span>
                  </button>
                );
              })}
            </div>

            {/* Right: Interactive Buyer Spotlight with Live Mesh BG & Track Schematic */}
            <div
              ref={stageRef}
              className="mm-buyer-stage"
              role="tabpanel"
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              onClick={handleStageClick}
            >
              {/* Interactive Canvas + Mouse Spotlight + Blueprint Grid Layers */}
              <div className="mm-stage-grid-bg" aria-hidden="true"></div>
              <div className="mm-stage-spotlight" aria-hidden="true"></div>
              <canvas ref={canvasRef} className="mm-interactive-canvas" aria-hidden="true" />

              <div key={current.id} className="mm-stage-content">
                <div className="mm-stage-badge-row">
                  <span className="mm-stage-pill">Track {current.id}</span>
                  <span className="mm-stage-track-label">Solution Provider Category</span>
                </div>
                <h3 className="mm-stage-title" style={{ marginBottom: "24px" }}>{current.category}</h3>

                <div className="mm-personas-heading">Target Buyer Personas &amp; Committees</div>
                <div className="mm-persona-grid">
                  {current.buyers.map((buyer) => (
                    <div
                      key={buyer}
                      className="mm-persona-chip"
                      onMouseEnter={() => triggerPulse()}
                    >
                      <span className="mm-persona-dot" aria-hidden="true"></span>
                      <span>{buyer}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Track Blueprint Visual filling the lower-center stage */}
              <div key={`vis-${current.id}`} className="mm-stage-visual" aria-hidden="true">
                <div className="mm-visual-topbar">
                  <span className="mm-visual-tag">
                    <span className="mm-visual-live-dot"></span>
                    {current.signalTag}
                  </span>
                  <span className="mm-visual-hint">INTERACTIVE TOPOLOGY · MOVE OR CLICK</span>
                </div>
                <TrackSchematic id={current.id} />
              </div>

              <div className="mm-stage-footer">
                <div className="mm-mandate-note">
                  <strong>Vetted Access:</strong> All delegate buyers hold active deployment budgets.
                </div>
                <Link
                  href="/sponsor-enquiry/"
                  className="mm-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  Enquire Now →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
