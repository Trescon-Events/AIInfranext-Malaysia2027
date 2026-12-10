"use client";

import React, { useState } from "react";
import Link from "next/link";

interface Track {
  id: string;
  category: string;
  buyers: string[];
  mandate: string;
}

const tracks: Track[] = [
  {
    id: "01",
    category: "AI compute and AI cloud",
    buyers: ["Heads of AI", "Platform engineering", "CTOs", "Enterprise architects", "Data centre operators"],
    mandate:
      "Connect directly with engineering leaders transitioning internal models from training experiments to production inference clusters, benchmarking on-premise GPU builds against sovereign cloud instances.",
  },
  {
    id: "02",
    category: "Hyperscale and cloud",
    buyers: ["CIOs", "CTOs", "Heads of cloud", "Regulated-sector technology leaders", "Government agencies"],
    mandate:
      "Present your domestic Malaysian region, hybrid-cloud management tooling, and enterprise governance frameworks to Tier 1 financial, telecommunication and public sector workload owners.",
  },
  {
    id: "03",
    category: "Data centres",
    buyers: ["Hyperscalers", "AI cloud providers", "Enterprise infrastructure heads", "Infrastructure capital"],
    mandate:
      "Market available multi-megawatt campus capacity, high-density shell availability, and liquid-cooling-ready data halls to tenants seeking immediate operational timelines.",
  },
  {
    id: "04",
    category: "Networking and connectivity",
    buyers: ["Heads of infrastructure", "Telecom leaders", "Subsea network developers", "Interconnect teams"],
    mandate:
      "Position high-bandwidth optical backhauls, subsea landing routing, and ultra-low latency data centre interconnect fabrics required for distributed AI clustering.",
  },
  {
    id: "05",
    category: "Cybersecurity",
    buyers: ["CISOs", "Heads of risk/GRC", "Security architects", "Disaster recovery and compliance leaders"],
    mandate:
      "Address mandatory compliance with the Cyber Security Act 2024, model weight protection, zero-trust infrastructure access, and real-time inference telemetry security.",
  },
  {
    id: "06",
    category: "Private cloud and HCI",
    buyers: ["Regulated-sector technology leaders", "Financial architects", "Sovereign cloud decision-makers"],
    mandate:
      "Showcase sovereign on-premise compute appliances, hyperconverged infrastructure, and strict data residency solutions for banking and government clients under PDPA.",
  },
  {
    id: "07",
    category: "Power and cooling",
    buyers: ["Data centre developers", "Grid engineers", "Energy transition planners", "Infrastructure investors"],
    mandate:
      "Provide liquid-to-chip, direct-to-chip, immersion thermal solutions, and behind-the-meter green power architectures solving tropical high-density heat rejection.",
  },
  {
    id: "08",
    category: "Systems integration",
    buyers: ["CEOs", "CIOs", "Chief digital officers", "Enterprise transformation programme directors"],
    mandate:
      "Position your enterprise integration advisory, workload orchestration, and legacy modernisation expertise directly in front of buyers managing complex AI transitions.",
  },
  {
    id: "09",
    category: "Capital and finance",
    buyers: ["Campus developers", "Utility providers", "State investment agencies", "Sovereign wealth funds"],
    mandate:
      "Engage institutional capital allocators, project finance teams, and infrastructure developers structuring multi-phase hyperscale campus deployments and energy transition assets.",
  },
];

export default function FindRowAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = tracks[activeIndex];

  const handleMouseEnter = (idx: number) => {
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
                    onMouseEnter={() => handleMouseEnter(idx)}
                  >
                    <span>{track.category}</span>
                    <span className="mm-tab-arrow" aria-hidden="true">→</span>
                  </button>
                );
              })}
            </div>

            {/* Right: Interactive Buyer Spotlight */}
            <div className="mm-buyer-stage" role="tabpanel">
              <div key={current.id} className="mm-stage-content">
                <div className="mm-stage-badge-row">
                  <span className="mm-stage-pill">Track {current.id}</span>
                  <span className="mm-stage-track-label">Solution Provider Category</span>
                </div>
                <h3 className="mm-stage-title">{current.category}</h3>

                <div className="mm-mandate-block">
                  <span className="mm-mandate-label">Commercial Value &amp; Positioning</span>
                  <p className="mm-stage-description">{current.mandate}</p>
                </div>

                <div className="mm-personas-heading">Target Buyer Personas &amp; Committees</div>
                <div className="mm-persona-grid">
                  {current.buyers.map((buyer) => (
                    <div key={buyer} className="mm-persona-chip">
                      <span className="mm-persona-dot" aria-hidden="true"></span>
                      <span>{buyer}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mm-stage-footer">
                <div className="mm-mandate-note">
                  <strong>Vetted Access:</strong> All delegate buyers hold active deployment budgets.
                </div>
                <Link href="/sponsor-enquiry/" className="mm-cta-link">
                  Request Track Prospectus →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
