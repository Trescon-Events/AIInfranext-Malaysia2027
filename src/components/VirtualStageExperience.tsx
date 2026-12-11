"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function VirtualStageExperience() {
  const [activeIdx, setActiveIdx] = useState(0);

  const pillars = [
    {
      number: "01",
      label: "PILLAR 1",
      title: "Enterprise AI Demand, Accelerated Compute & AI Factories",
      summary:
        "Enterprise workloads and accelerated computing capacity required to train, fine-tune and run production AI.",
      coverage: [
        "Enterprise AI workloads",
        "GPUs and accelerators",
        "AI servers and high-performance computing (HPC)",
        "Training and inference",
        "AI factories",
        "GPU-as-a-Service (GPUaaS) and specialist AI cloud",
        "High-performance interconnects",
        "Compute utilisation and economics",
      ],
    },
    {
      number: "02",
      label: "PILLAR 2",
      title: "AI-Ready Data Centres, Power & Cooling Infrastructure",
      summary:
        "The physical facilities, power systems and cooling infrastructure required for high-density AI workloads and resilient digital services.",
      coverage: [
        "Hyperscale and colocation facilities",
        "High-density racks and power distribution",
        "Grid access and renewables",
        "Onsite generation and storage",
        "Advanced cooling",
        "Water management",
        "Facility efficiency and resilience",
      ],
    },
    {
      number: "03",
      label: "PILLAR 3",
      title: "Trusted Cloud, Data Infrastructure, Connectivity & Sovereign AI",
      summary:
        "Trusted cloud, data and connectivity architectures for sensitive, regulated and enterprise AI workloads.",
      coverage: [
        "Public, private, hybrid and multi-cloud",
        "Malaysian cloud regions",
        "Sovereign cloud and data residency",
        "Storage and AI data platforms",
        "Pipelines and integration",
        "Fibre, subsea and interconnection",
        "Edge AI",
        "Workload portability and data governance",
      ],
    },
    {
      number: "04",
      label: "PILLAR 4",
      title: "AI Infrastructure Platforms, Operations, Security & Resilience",
      summary:
        "The platform, orchestration, operational and security capabilities required to deploy and run AI infrastructure reliably at scale.",
      coverage: [
        "Platform engineering, orchestration and containerisation",
        "Kubernetes and GPU scheduling",
        "Model serving",
        "MLOps/LLMOps",
        "Observability and performance",
        "Workload security",
        "Availability, incident response and recovery",
      ],
    },
  ];

  const crossCuttingThemes = [
    { num: "1", title: "Government, Policy & Regulatory Governance" },
    { num: "2", title: "Capital, Project Finance & Infrastructure Economics" },
    { num: "3", title: "Trust, Security & Resilience by Design" },
    { num: "4", title: "Sustainability & Resource Efficiency" },
    { num: "5", title: "People, Skills & Operating Models" },
    { num: "6", title: "Local Industry Development & Value Capture" },
  ];

  const currentPillar = pillars[activeIdx];

  const renderPillarIcon = (num: string) => {
    if (num === "01") {
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="9" stroke="var(--aqua)" />
          <path d="M12 3v18M3 12h18" stroke="var(--cyan)" strokeDasharray="2 2" />
          <circle cx="12" cy="12" r="3" fill="var(--aqua)" />
        </svg>
      );
    }
    if (num === "02") {
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="4" y="3" width="16" height="6" rx="1.5" stroke="var(--aqua)" />
          <rect x="4" y="11" width="16" height="6" rx="1.5" stroke="var(--cyan)" />
          <path d="M8 6h.01M8 14h.01M16 6h2M16 14h2" stroke="var(--aqua)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    }
    if (num === "03") {
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" stroke="var(--aqua)" />
          <path d="M12 12v5m0 0l-2-2m2 2l2-2" stroke="var(--cyan)" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    }
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="var(--aqua)" />
        <path d="m9 12 2 2 4-4" stroke="var(--cyan)" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  };

  return (
    <div
      style={{
        borderRadius: "24px",
        backgroundColor: "#020614",
        border: "1px solid rgba(255, 255, 255, 0.15)",
        padding: "40px 32px",
        boxShadow: "0 24px 60px rgba(0, 0, 0, 0.7)",
        position: "relative",
        overflow: "hidden",
        color: "#FFFFFF",
      }}
    >
      {/* Theatrical Overhead Stage Spotlight Glow */}
      <div
        style={{
          position: "absolute",
          top: "-80px",
          left: "20%",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background: "rgba(0, 180, 197, 0.12)",
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      ></div>

      {/* Top accent hairline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, transparent, var(--aqua), transparent)",
          opacity: 0.85,
        }}
        aria-hidden="true"
      ></div>

      <div style={{ position: "relative", zIndex: 10 }}>
        {/* Stage Display Header */}
        <div style={{ marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(255, 255, 255, 0.1)" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--aqua)", marginBottom: "8px" }}>
            Programme
          </div>
          <h2 style={{ fontSize: "36px", fontWeight: 800, color: "#FFFFFF", lineHeight: 1.26, letterSpacing: "-0.02em", marginBottom: "16px" }}>
            Four Pillars. One infrastructure ecosystem. Two days.
          </h2>
          <p style={{ fontSize: "16px", color: "#C9DCEC", maxWidth: "760px", lineHeight: 1.6, margin: 0 }}>
            The agenda is structured around four decisions facing Malaysian organisations deploying AI infrastructure in 2027.
          </p>
        </div>

        {/* Theatrical Stage Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "28px",
            alignItems: "start",
          }}
        >
          {/* Stage Pillar Selectors (Left Column) - Changes on hover, not clickable */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {pillars.map((pillar, idx) => {
              const isCurrent = activeIdx === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  style={{
                    textAlign: "left",
                    padding: "18px 20px",
                    borderRadius: "12px",
                    border: isCurrent ? "1px solid var(--aqua)" : "1px solid rgba(255, 255, 255, 0.1)",
                    backgroundColor: isCurrent ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.02)",
                    color: isCurrent ? "#FFFFFF" : "#94A3B8",
                    position: "relative",
                    overflow: "hidden",
                    cursor: "default",
                    userSelect: "none",
                    transition: "all 0.25s ease",
                    boxShadow: isCurrent ? "0 8px 25px rgba(0, 180, 197, 0.2)" : "none",
                  }}
                >
                  {/* Active Indicator Bar */}
                  {isCurrent && (
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "4px",
                        backgroundColor: "var(--aqua)",
                        boxShadow: "0 0 10px var(--aqua)",
                      }}
                    ></div>
                  )}

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "13px",
                        fontWeight: 800,
                        color: isCurrent ? "var(--aqua)" : "var(--cyan)",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {pillar.label}
                    </span>
                    <span style={{ opacity: isCurrent ? 1 : 0.6 }}>{renderPillarIcon(pillar.number)}</span>
                  </div>
                  <div style={{ fontSize: "14.5px", fontWeight: 700, color: isCurrent ? "#FFFFFF" : "#E2E8F0", lineHeight: 1.35 }}>
                    {pillar.title}
                  </div>
                </div>
              );
            })}

            <div style={{ paddingTop: "12px", borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}>
              <Link
                href="/apply/"
                className="btn btn-primary"
                style={{ width: "100%", textAlign: "center", display: "block", padding: "12px" }}
              >
                Apply for a Delegate Pass →
              </Link>
            </div>
          </div>

          {/* Main Theatrical Stage Display Panel (Right Column) */}
          <div
            style={{
              borderRadius: "16px",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              backgroundColor: "rgba(7, 21, 47, 0.90)",
              padding: "36px 32px",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 20px 48px rgba(0, 0, 0, 0.6)",
              backdropFilter: "blur(16px)",
            }}
          >
            {/* Top Screen Lighting Scrim */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "2px",
                background: "linear-gradient(90deg, transparent, var(--aqua), transparent)",
                opacity: 0.9,
              }}
              aria-hidden="true"
            ></div>

            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "44px",
                      fontWeight: 900,
                      color: "var(--aqua)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1,
                    }}
                  >
                    {currentPillar.number}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: "var(--cyan)",
                    }}
                  >
                    {currentPillar.label}
                  </span>
                </div>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                    backgroundColor: "rgba(0, 180, 197, 0.12)",
                    border: "1px solid rgba(46, 232, 209, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {renderPillarIcon(currentPillar.number)}
                </div>
              </div>

              <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#FFFFFF", marginBottom: "14px", lineHeight: 1.3 }}>
                {currentPillar.title}
              </h3>

              <p style={{ fontSize: "15px", color: "#C9DCEC", lineHeight: 1.6, marginBottom: "24px" }}>
                {currentPillar.summary}
              </p>

              {/* Key Areas Grid */}
              <div style={{ paddingTop: "24px", borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--aqua)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "14px" }}>
                  Key Areas
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "10px" }}>
                  {currentPillar.coverage.map((item, cIdx) => (
                    <div
                      key={cIdx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        padding: "11px 14px",
                        borderRadius: "8px",
                        backgroundColor: "rgba(255, 255, 255, 0.04)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "var(--aqua)",
                          marginTop: "6px",
                          flexShrink: 0,
                          boxShadow: "0 0 6px var(--aqua)",
                        }}
                      ></span>
                      <span style={{ fontSize: "13px", color: "#E2E8F0", lineHeight: 1.45 }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cross-Cutting Themes Band */}
        <div className="cross-cutting-band">
          <div className="cross-cutting-top-accent" aria-hidden="true"></div>
          <div className="cross-cutting-header">
            <span className="cross-cutting-kicker">CROSS-CUTTING THEMES</span>
            <span className="cross-cutting-divider" aria-hidden="true">|</span>
            <h3 className="cross-cutting-title">What connects all four pillars</h3>
          </div>

          <div className="cross-cutting-grid">
            {crossCuttingThemes.map((theme) => (
              <div key={theme.num} className="cross-cutting-item">
                <span className="cross-cutting-num">{theme.num}.</span>
                <span className="cross-cutting-text">{theme.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
