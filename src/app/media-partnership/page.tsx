import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormCard from "@/components/FormCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media Partnership",
  description: "Reach senior enterprise, government and infrastructure leaders across Malaysia and the ASEAN region.",
};

const mediaBenefits = [
  {
    num: "01",
    title: "Full Summit Press Access",
    description:
      "Access all plenary sessions, keynote speeches, regulatory presentations, and the technology exhibition across both days.",
  },
  {
    num: "02",
    title: "Dedicated Media Facilities",
    description:
      "Utilise dedicated workspace equipped with high-speed connectivity to conduct interviews and file stories onsite.",
  },
  {
    num: "03",
    title: "Executive Interview Access",
    description:
      "Gain priority facilitation to interview keynote speakers, enterprise CXOs, and visiting government dignitaries.",
  },
  {
    num: "04",
    title: "Official Media Kit & Assets",
    description:
      "Receive embargoed press announcements, speaker profiles, market data summaries, and official photography.",
  },
  {
    num: "05",
    title: "Amplified Brand Visibility",
    description:
      "Your publication logo featured on the official website, marketing emails, on-site media boards, and event signage.",
  },
  {
    num: "06",
    title: "Editorial Exclusives",
    description:
      "First access to emerging data on Malaysia’s AI infrastructure buildout, National AI Action Plan 2026–2030 progress, and enterprise deployment cases.",
  },
  {
    num: "07",
    title: "High-Level Networking",
    description:
      "Connect with corporate communications heads, marketing directors, and industry analysts across the ASEAN AI infrastructure ecosystem.",
  },
  {
    num: "08",
    title: "Regional Distribution",
    description:
      "Co-distribute special editorial features and interview series through Trescon’s extensive ASEAN digital channels.",
  },
];

export default function MediaPartnershipPage() {
  return (
    <>
      <Header />

      <main>
        <section className="section section-dark" style={{ padding: "56px 0" }}>
          <div className="container">
            <div style={{ maxWidth: "800px" }}>
              <h1 style={{ color: "#FFFFFF", marginBottom: "14px" }}>Partner with us on coverage</h1>
              <p style={{ fontSize: "16px", color: "#C9DCEC", lineHeight: 1.6, marginBottom: "24px" }}>
                Reach senior enterprise, government and infrastructure leaders across Malaysia and the ASEAN region. Tell us about your publication and we will come back with a partnership that fits.
              </p>
              <a href="#media-proposal-form" className="btn btn-primary">
                Apply for Media Partnership →
              </a>
            </div>
          </div>
        </section>

        {/* Media Partner Benefits (4x2 Numbered Cards) */}
        <section className="ws-section" id="media-benefits">
          <div className="container">
            <div className="ws-header">
              <h2 className="ws-title">Media Partner Benefits</h2>
              <p className="ws-lead">
                Dedicated support and access for global and regional technology and business journalism
              </p>
            </div>

            <div className="pb-grid">
              {mediaBenefits.map((benefit) => (
                <article key={benefit.num} className="pb-card">
                  <span className="pb-num">{benefit.num}</span>
                  <h3 className="pb-title">{benefit.title}</h3>
                  <p className="pb-text">{benefit.description}</p>
                </article>
              ))}
            </div>

            <div className="ws-cta-wrap">
              <a href="#media-proposal-form" className="ws-cta-btn">
                <span>APPLY FOR MEDIA PARTNERSHIP</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section section-wash" id="media-proposal-form">
          <div className="container-narrow">
            <FormCard
              title="Media Partnership Proposal"
              subtitle="Tell us about your audience reach and proposed collaboration."
              submitText="Submit partnership proposal"
            >
              <div className="form-group">
                <label className="form-label">Contact name</label>
                <input type="text" className="form-control" required placeholder="e.g. Melissa Tan" />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group">
                  <label className="form-label">Business email</label>
                  <input type="email" className="form-control" required placeholder="name@media.com" />
                </div>
                <div className="form-group">
                  <label className="form-label">Media house / Platform</label>
                  <input type="text" className="form-control" required placeholder="Outlet name" />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group">
                  <label className="form-label">Media distribution reach</label>
                  <input type="text" className="form-control" required placeholder="e.g. 150k monthly readers" />
                </div>
                <div className="form-group">
                  <label className="form-label">Website URL</label>
                  <input type="url" className="form-control" required placeholder="https://media.com" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Proposed collaboration</label>
                <textarea className="form-control" required placeholder="Describe editorial coverage, interview distribution, email broadcast or logo exchange proposals..."></textarea>
              </div>
            </FormCard>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
