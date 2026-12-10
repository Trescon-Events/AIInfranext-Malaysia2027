import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";

export default function WhySponsorSection() {
  const mechanisms = [
    {
      title: "Target-Account Access",
      description:
        "Connect directly with pre-mapped decision-makers across Malaysia's leading enterprises, hyperscalers and infrastructure operators.",
      image: "/images/sponsor-benefits/01-target-account-access.webp",
      alt: "Target-Account Access",
    },
    {
      title: "Problem-Led Relevance",
      description:
        "Position technology solutions around active NCCP, Cyber Security Act 2024 and enterprise AI infrastructure deployment priorities.",
      image: "/images/sponsor-benefits/02-problem-led-relevance.webp",
      alt: "Problem-Led Relevance",
    },
    {
      title: "Executive Authority",
      description:
        "Lead substantive keynote and panel discussions before a room composed of senior enterprise and infrastructure buyers.",
      image: "/images/sponsor-benefits/03-executive-authority.webp",
      alt: "Executive Authority",
    },
    {
      title: "Curated Engagement",
      description:
        "Host closed-door CXO boardrooms and executive roundtables focused on live deployment challenges.",
      image: "/images/sponsor-benefits/04-curated-engagement.webp",
      alt: "Curated Engagement",
    },
    {
      title: "Commercial Intelligence",
      description:
        "Gain direct insight into the 6-to-18 month procurement and architecture priorities of Malaysian buyers.",
      image: "/images/sponsor-benefits/05-commercial-intelligence.webp",
      alt: "Commercial Intelligence",
    },
    {
      title: "Pipeline Enablement",
      description:
        "Facilitate high-intent, curated onsite introductions to matched decision-makers that translate into active sales pipeline.",
      image: "/images/sponsor-benefits/06-pipeline-enablement.webp",
      alt: "Pipeline Enablement",
    },
  ];

  return (
    <section className="ws-section" id="why-sponsor">
      <div className="container">
        <div className="ws-header">
          <h2 className="ws-title">
            Why Sponsor
            <br />
            AI InfraNext Malaysia 2027
          </h2>
          <p className="ws-lead">
            Six targeted commercial mechanisms engineered to generate pipeline and establish authority
          </p>
        </div>

        <div className="ws-grid">
          {mechanisms.map((item) => (
            <article key={item.title} className="ws-card">
              <div className="ws-img-wrap">
                <Image
                  src={getAssetPath(item.image)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 992px) 50vw, 33vw"
                  style={{ objectFit: "cover", objectPosition: "center 20%" }}
                />
              </div>
              <div className="ws-card-body">
                <h3 className="ws-card-title">{item.title}</h3>
                <p className="ws-card-text">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="ws-cta-wrap">
          <Link href="/sponsor-enquiry/" className="ws-cta-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 17l-1.5 1.5a2.12 2.12 0 0 1-3-3L8 14" />
              <path d="M14 14l1.5 1.5a2.12 2.12 0 0 1-3 3L11 17" />
              <path d="M16 11l2.5-2.5a2.12 2.12 0 0 0-3-3L13 8l-2-2-4.5 4.5a2.12 2.12 0 0 0 0 3L8 15" />
              <path d="M19.5 11.5L14 17" />
            </svg>
            <span>ENQUIRE ABOUT SPONSORSHIP</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
