import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";

export default function SpeakingShowcase() {
  const criteria = [
    "Named enterprise builds",
    "Accelerated compute architectures",
    "Grid & power constraints",
    "Hard production trade-offs",
  ];

  return (
    <section className="section section-wash speaking-section">
      <div className="container">
        <div className="speaking-showcase-card">
          <div className="speaking-top-accent" aria-hidden="true"></div>

          {/* Left: Editorial Content */}
          <div className="speaking-content">
            <div className="eyebrow eyebrow-dark">
              <span className="eyebrow-beacon" aria-hidden="true"></span>
              Speaking
            </div>

            <h2 className="speaking-heading">
              If you are putting AI into production, we want you on the stage
            </h2>

            <p className="speaking-lead">
              We are looking for leaders running live infrastructure deployments: named enterprise builds, accelerated compute architectures, grid constraints, and decisions that required hard trade-offs.
            </p>

            <div className="speaking-criteria-grid" aria-label="Stage focus areas">
              {criteria.map((item) => (
                <div key={item} className="speaking-criteria-item">
                  <span className="speaking-criteria-dot" aria-hidden="true"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="speaking-actions">
              <Link href="/speak/" className="btn btn-dark">
                Apply to speak →
              </Link>
              <Link href="/speakers/" className="speaking-secondary-link">
                View past speakers →
              </Link>
            </div>
          </div>

          {/* Right: Executive Stage Visual */}
          <div className="speaking-visual">
            <Image
              src={getAssetPath("/images/conference-stage-clean.jpg")}
              alt="Executive keynote speaker on the AI InfraNext main stage"
              fill
              sizes="(max-width: 960px) 100vw, 45vw"
              style={{ objectFit: "cover", objectPosition: "62% center" }}
            />
            <div className="speaking-visual-scrim" aria-hidden="true"></div>
            <div className="speaking-visual-caption">
              <div className="speaking-caption-tag">
                <span className="speaking-caption-dot" aria-hidden="true"></span>
                Main Stage · Kuala Lumpur · 20–21 July 2027
              </div>
              <div className="speaking-caption-sub">
                40+ Practitioner Keynotes &amp; Executive Panels · Editorial-led agenda
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
