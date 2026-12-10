import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormCard from "@/components/FormCard";
import PdpaConsent from "@/components/PdpaConsent";
import { getAssetPath } from "@/lib/assets";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apply for a Delegate Pass",
  description:
    "AI InfraNext Malaysia 2027 brings together C-suite executives, infrastructure architects, utility planners, and institutional investors driving Malaysia's AI buildout.",
};

const delegateDimensions = [
  {
    title: "Access to All Summit Sessions",
    description:
      "Attend plenary keynotes, practitioner case studies, and executive panels across all four pillars: Enterprise AI Demand & Compute, Data Centres & Power, Trusted Cloud & Sovereign AI, and AI Platforms & Resilience.",
    image: "/images/delegate-benefits/01-access-to-all-summit-sessions.webp",
  },
  {
    title: "Peer Networking With Senior Leaders",
    description:
      "Meet 500+ pre-qualified senior leaders from enterprises, hyperscalers, data centre operators, utilities, and government agencies. No public crowds.",
    image: "/images/delegate-benefits/02-peer-networking-with-senior-leaders.webp",
  },
  {
    title: "Curated Technology Showcases",
    description:
      "Evaluate production-grade technology on a controlled exhibition floor. Meet accelerated compute, liquid cooling, cloud, networking, and cybersecurity providers.",
    image: "/images/delegate-benefits/03-curated-technology-showcases.webp",
  },
  {
    title: "Executive Insights & Frameworks",
    description:
      "Get speaker presentations, policy summary briefs, and peer benchmarking insights to support your organisation’s 2027–2028 AI infrastructure roadmap.",
    image: "/images/delegate-benefits/04-executive-insights-and-frameworks.webp",
  },
  {
    title: "Closed-Door CXO Boardrooms",
    description:
      "Qualifying C-suite executives join private, facilitated boardrooms under the Chatham House rule. Discuss architectural, power, and regulatory challenges with peer decision-makers.",
    image: "/images/delegate-benefits/05-closed-door-cxo-boardrooms.webp",
  },
  {
    title: "Discreet Onsite Introductions",
    description:
      "Meet relevant solution partners and key stakeholders through face-to-face introductions on the event floor, matched to your priorities.",
    image: "/images/delegate-benefits/06-discreet-onsite-introductions.webp",
  },
  {
    title: "Exclusive Senior Buyer Lounge",
    description:
      "Use private executive lounges and dedicated networking breaks for discreet, high-level conversations.",
    image: "/images/delegate-benefits/07-exclusive-senior-buyer-lounge.webp",
  },
  {
    title: "Official Event Platform Access",
    description:
      "Use the summit mobile and web app to view the agenda, browse speaker profiles, manage your schedule, and connect with peers before, during, and after the summit.",
    image: "/images/delegate-benefits/08-official-event-platform-access.webp",
  },
];

export default function ApplyPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero: Built for Decision-Makers and Partners */}
        <section className="section section-dark" style={{ padding: "64px 0" }}>
          <div className="container">
            <div style={{ maxWidth: "820px" }}>
              <h1 style={{ color: "#FFFFFF", marginBottom: "18px" }}>
                Built for Decision-Makers and Partners
              </h1>
              <p style={{ fontSize: "17px", color: "#C9DCEC", lineHeight: 1.65, marginBottom: "28px", maxWidth: "74ch" }}>
                AI InfraNext Malaysia 2027 brings together C-suite executives, infrastructure architects, utility planners, and institutional investors driving Malaysia&apos;s AI buildout. Examine real-world deployment economics, learn from engineering leaders, and build partnerships across the full compute and energy stack.
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", marginBottom: "28px" }}>
                <a href="#delegate-application" className="btn btn-primary">
                  Apply for Delegate Pass →
                </a>
                <Link href="/business-pass/" className="btn btn-outline-white">
                  Buy Business Pass (USD 499) →
                </Link>
              </div>

              <div style={{ background: "rgba(0,180,197,0.1)", borderLeft: "4px solid var(--cyan)", padding: "16px 20px", borderRadius: "0 6px 6px 0" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: "12px", fontWeight: 700, color: "var(--aqua)", textTransform: "uppercase", marginBottom: "4px" }}>
                  Built for High-Level Collaboration, Not Crowds
                </div>
                <p style={{ fontSize: "14px", color: "#FFFFFF", margin: 0, lineHeight: 1.55, maxWidth: "none" }}>
                  <strong>Delegate Pass (Complimentary by Invitation):</strong> Reserved for enterprise and government leaders with active deployment, cloud, or infrastructure budgets.<br />
                  <strong>Business Pass (USD 499):</strong> Controlled access for solution providers, consultancies, and technology vendors looking to engage key buyers. (<Link href="/business-pass/" style={{ color: "var(--aqua)", textDecoration: "underline" }}>Buy a Business Pass here →</Link>)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Your Gateway to Malaysia's AI Infra Ecosystem (8 Core Dimensions) */}
        <section className="ws-section" id="delegate-benefits">
          <div className="container">
            <div className="ws-header">
              <h2 className="ws-title">Your Gateway to Malaysia&apos;s AI Infra Ecosystem</h2>
              <p className="ws-lead">
                Eight core dimensions designed to maximise executive time and drive production value
              </p>
            </div>

            <div className="db-grid">
              {delegateDimensions.map((item) => (
                <article key={item.title} className="ws-card">
                  <div className="ws-img-wrap db-img-wrap">
                    <Image
                      src={getAssetPath(item.image)}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      style={{ objectFit: "cover", objectPosition: "center 20%" }}
                    />
                  </div>
                  <div className="ws-card-body db-card-body">
                    <h3 className="ws-card-title db-card-title">{item.title}</h3>
                    <p className="ws-card-text db-card-text">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Delegate Application Form */}
        <section className="section section-wash" id="delegate-application">
          <div className="container-narrow">
            <FormCard
              title="Delegate Application"
              subtitle="Delegate places are reviewed by the steering committee and confirmed on the strength of your role and infrastructure mandate."
              submitText="Submit application"
              followUpNote="Applications are evaluated by the steering committee. We follow up within two working days."
            >
              <div className="form-group">
                <label className="form-label">Full name</label>
                <input type="text" className="form-control" required placeholder="e.g. Ts. Dr. Aminah Abdullah" />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group">
                  <label className="form-label">Work email address</label>
                  <input type="email" className="form-control" required placeholder="name@organisation.com" />
                </div>
                <div className="form-group">
                  <label className="form-label">Organisation / Enterprise name</label>
                  <input type="text" className="form-control" required placeholder="Organisation name" />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group">
                  <label className="form-label">Job title / Designation</label>
                  <input type="text" className="form-control" required placeholder="e.g. Chief Technology Officer" />
                </div>
                <div className="form-group">
                  <label className="form-label">Mobile phone number</label>
                  <input type="tel" className="form-control" required placeholder="+60 12-345 6789" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Industry sector</label>
                <select className="form-control" required defaultValue="">
                  <option value="">Select industry...</option>
                  <option value="Banking & Financial Services">Banking &amp; Financial Services</option>
                  <option value="Energy, Utilities & Grid">Energy, Utilities &amp; Grid</option>
                  <option value="Telecommunications & Networks">Telecommunications &amp; Networks</option>
                  <option value="Semiconductors & Manufacturing">Semiconductors &amp; Advanced Manufacturing</option>
                  <option value="Government & Public Agencies">Government &amp; Public Agencies</option>
                  <option value="Data Centre & Colocation">Data Centre &amp; Colocation Operator</option>
                  <option value="Infrastructure Capital & Finance">Infrastructure Capital &amp; Finance</option>
                  <option value="Healthcare & Life Sciences">Healthcare &amp; Life Sciences</option>
                  <option value="Transport & Logistics">Transport &amp; Logistics</option>
                  <option value="Other Enterprise">Other Enterprise</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Describe your active AI infrastructure mandate</label>
                <textarea className="form-control" required placeholder="Briefly specify your role in evaluating, purchasing or deploying accelerated compute, cloud, data centre, power or cybersecurity infrastructure..."></textarea>
              </div>

              <PdpaConsent />
            </FormCard>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
