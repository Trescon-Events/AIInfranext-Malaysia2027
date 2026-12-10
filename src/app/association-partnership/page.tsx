import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormCard from "@/components/FormCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Association Partnership",
  description: "We work with industry associations, engineering bodies and ecosystem organisations to connect members with decisions shaping Malaysia's AI infrastructure.",
};

const associationBenefits = [
  {
    num: "01",
    title: "Institutional Co-Branding",
    description:
      "Prominent display of your association’s emblem across the official website, marketing campaigns, on-site banners, and post-event reports.",
  },
  {
    num: "02",
    title: "Complimentary Member Passes",
    description:
      "Receive an allocation of complimentary VIP Delegate Passes for your board members and qualifying institutional members.",
  },
  {
    num: "03",
    title: "Joint Industry Outreach",
    description:
      "Collaborate on targeted member communications, highlighting relevant regulatory and technological transformation topics.",
  },
  {
    num: "04",
    title: "Speaking & Panel Representation",
    description:
      "Nominate association leadership to deliver opening remarks, participate in policy panels, or moderate executive roundtables.",
  },
  {
    num: "05",
    title: "Advocacy & Policy Alignment",
    description:
      "Provide a dedicated platform to communicate your association’s developmental roadmaps, standards, and regulatory priorities.",
  },
  {
    num: "06",
    title: "Executive Networking Access",
    description:
      "Connect member leaders with international technology innovators and regional enterprise infrastructure peers.",
  },
  {
    num: "07",
    title: "Post-Event Industry Reports",
    description:
      "Receive post-event data summaries, session transcripts, and industry insights to distribute across your membership.",
  },
  {
    num: "08",
    title: "Long-Term Strategic Collaboration",
    description:
      "Establish recurring annual collaboration across Trescon’s global portfolio of AI and digital infrastructure summits.",
  },
];

export default function AssociationPartnershipPage() {
  return (
    <>
      <Header />

      <main>
        <section className="section section-dark" style={{ padding: "56px 0" }}>
          <div className="container">
            <div style={{ maxWidth: "800px" }}>
              <h1 style={{ color: "#FFFFFF", marginBottom: "14px" }}>Bring your members into the room</h1>
              <p style={{ fontSize: "16px", color: "#C9DCEC", lineHeight: 1.6, marginBottom: "24px" }}>
                We work with industry associations, engineering bodies and ecosystem organisations to connect members with the decisions shaping Malaysia&apos;s AI infrastructure. Tell us about yours.
              </p>
              <a href="#association-proposal-form" className="btn btn-primary">
                Become an Association Partner →
              </a>
            </div>
          </div>
        </section>

        {/* Association Partner Benefits (4x2 Numbered Cards) */}
        <section className="ws-section" id="association-benefits">
          <div className="container">
            <div className="ws-header">
              <h2 className="ws-title">Association Partner Benefits</h2>
              <p className="ws-lead">
                Aligning national bodies, technology associations, and industry guilds
              </p>
            </div>

            <div className="pb-grid">
              {associationBenefits.map((benefit) => (
                <article key={benefit.num} className="pb-card">
                  <span className="pb-num">{benefit.num}</span>
                  <h3 className="pb-title">{benefit.title}</h3>
                  <p className="pb-text">{benefit.description}</p>
                </article>
              ))}
            </div>

            <div className="ws-cta-wrap">
              <a href="#association-proposal-form" className="ws-cta-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 17l-1.5 1.5a2.12 2.12 0 0 1-3-3L8 14" />
                  <path d="M14 14l1.5 1.5a2.12 2.12 0 0 1-3 3L11 17" />
                  <path d="M16 11l2.5-2.5a2.12 2.12 0 0 0-3-3L13 8l-2-2-4.5 4.5a2.12 2.12 0 0 0 0 3L8 15" />
                  <path d="M19.5 11.5L14 17" />
                </svg>
                <span>BECOME AN ASSOCIATION PARTNER</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section section-wash" id="association-proposal-form">
          <div className="container-narrow">
            <FormCard
              title="Association Collaboration"
              subtitle="Connect your professional community with the summit."
              submitText="Submit partnership enquiry"
            >
              <div className="form-group">
                <label className="form-label">Contact person name</label>
                <input type="text" className="form-control" required placeholder="e.g. Ts. Ahmad Razif" />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group">
                  <label className="form-label">Official email</label>
                  <input type="email" className="form-control" required placeholder="name@association.org.my" />
                </div>
                <div className="form-group">
                  <label className="form-label">Association / Institution name</label>
                  <input type="text" className="form-control" required placeholder="Organisation name" />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group">
                  <label className="form-label">Designation</label>
                  <input type="text" className="form-control" required placeholder="e.g. Secretary General" />
                </div>
                <div className="form-group">
                  <label className="form-label">Active member base count</label>
                  <input type="text" className="form-control" required placeholder="e.g. 2,500 enterprise members" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">How would you like to collaborate?</label>
                <textarea className="form-control" required placeholder="Outline member delegation allocations, working group representation, supporting endorsement, or joint executive briefings..."></textarea>
              </div>
            </FormCard>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
