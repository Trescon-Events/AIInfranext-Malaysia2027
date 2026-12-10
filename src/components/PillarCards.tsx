"use client";

import React, { useState } from "react";

export default function PillarCards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const pillars = [
    {
      num: "01",
      title: "Enterprise AI Demand, Accelerated Compute & AI Factories",
      subtitle: "Enterprise workloads and accelerated computing capacity required to train, fine-tune and run production AI.",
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
      num: "02",
      title: "AI-Ready Data Centres, Power & Cooling Infrastructure",
      subtitle: "The physical facilities, power systems and cooling infrastructure required for high-density AI workloads and resilient digital services.",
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
      num: "03",
      title: "Trusted Cloud, Data Infrastructure, Connectivity & Sovereign AI",
      subtitle: "Trusted cloud, data and connectivity architectures for sensitive, regulated and enterprise AI workloads.",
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
      num: "04",
      title: "AI Infrastructure Platforms, Operations, Security & Resilience",
      subtitle: "The platform, orchestration, operational and security capabilities required to deploy and run AI infrastructure reliably at scale.",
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

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div>
      <div className="pillars-grid">
        {pillars.map((p, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className={`pillar-card ${isOpen ? "open" : ""}`}>
              <div className="pillar-header" onClick={() => toggle(idx)}>
                <span className="pillar-index">{p.num}</span>
                <div className="pillar-title-wrap">
                  <div className="pillar-title">{p.title}</div>
                  <div className="pillar-subtitle">{p.subtitle}</div>
                </div>
                <div className="pillar-toggle-icon">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="pillar-body">
                <div className="pillar-body-inner">
                  <div className="pillar-coverage-label">Key Areas</div>
                  <ul className="pillar-coverage-list">
                    {p.coverage.map((c, cIdx) => (
                      <li key={cIdx}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cross-Cutting Themes (Light Variant) */}
      <div className="cross-cutting-band cross-cutting-light">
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
  );
}
