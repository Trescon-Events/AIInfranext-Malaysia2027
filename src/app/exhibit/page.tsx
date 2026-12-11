import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormCard from "@/components/FormCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exhibit",
  description: "Same room. Same enterprise buyers. Entry-level investment. Reserve your exhibition space at AI InfraNext | Malaysia 2027.",
};

const packageInclusions = [
  {
    num: "01",
    tag: "FLOOR",
    title: "4 SQM Raw Space",
    desc: "Allocated space on the main showcase floor. Booth build not included, framed intentionally to keep entry costs accessible.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 12h16M12 4v16" strokeDasharray="2 2" opacity="0.6" />
        <path d="M8 8h2v2H8zM14 14h2v2h-2z" />
      </svg>
    ),
  },
  {
    num: "02",
    tag: "ACCESS",
    title: "4 Conference Passes",
    desc: "Full access for your sales, technical and executive team across both summit days.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M9 3v4M15 3v4" />
        <circle cx="10" cy="12" r="2" />
        <path d="M7.5 17a3 3 0 0 1 5 0M15 11h2.5M15 14.5h2.5" />
      </svg>
    ),
  },
  {
    num: "03",
    tag: "DIGITAL",
    title: "Digital & Web Visibility",
    desc: "Company profile, logo and website link retained on the official summit site for six months.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    num: "04",
    tag: "VENUE",
    title: "On-Site Branding",
    desc: "Logo featured across exhibition directional signage, event guide and holding screens.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
        <path d="M7 9h5M7 12h10" />
      </svg>
    ),
  },
  {
    num: "05",
    tag: "REPORT",
    title: "Infopack & Report Listing",
    desc: "Exhibitor branding inside the pre-event infopack and the post-summit market report.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
        <path d="M14 3v5h5M8.5 13h7M8.5 16.5h4.5" />
      </svg>
    ),
  },
  {
    num: "06",
    tag: "REACH",
    title: "Social Announcement",
    desc: "Combined social media announcement welcoming confirmed exhibitors to summit channels.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11v2a2 2 0 0 0 2 2h2l5 4V5L7 9H5a2 2 0 0 0-2 2z" />
        <path d="M16 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" />
      </svg>
    ),
  },
];

export default function ExhibitPage() {
  return (
    <>
      <Header />

      <main>
        <section className="section section-dark">
          <div className="container">
            <h1 style={{ color: "#FFFFFF", marginBottom: "18px" }}>
              Same room. Same enterprise buyers.<br />
              Entry-level investment.
            </h1>
            <p style={{ fontSize: "18px", color: "#C9DCEC", maxWidth: "76ch", lineHeight: 1.6, marginBottom: "28px" }}>
              500+ senior enterprise, government and infrastructure decision-makers across two days in Kuala Lumpur, with a branded presence on the showcase floor and visibility across summit channels.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              <a href="#exhibit-form" className="btn btn-primary">
                Reserve your space →
              </a>
              <span className="meta-line" style={{ color: "var(--aqua)" }}>20–21 July 2027 · Kuala Lumpur, Malaysia</span>
            </div>
          </div>
        </section>

        <section className="section section-light">
          <div className="container">
            <h2>The people you came for</h2>
            <p style={{ fontSize: "16px", maxWidth: "76ch" }}>
              The delegate base does not change with the tier. For entry-level exhibitors, direct access to the same 500+ senior decision-makers is the primary conversion driver.
            </p>

            <div className="stat-grid" style={{ boxShadow: "none", margin: "28px 0" }}>
              <div className="stat-card"><div className="stat-number">500+</div><div className="stat-label">Enterprise Delegates</div></div>
              <div className="stat-card"><div className="stat-number">40+</div><div className="stat-label">Keynote &amp; Panel Speakers</div></div>
              <div className="stat-card"><div className="stat-number">2</div><div className="stat-label">Full Exhibition Days</div></div>
              <div className="stat-card"><div className="stat-number">5</div><div className="stat-label">Buyer Constituencies</div></div>
            </div>

            <p style={{ fontSize: "14.5px", color: "var(--grey)" }}>
              Delegates include CIOs, CTOs, CISOs, heads of data, platform architects, facility developers and energy planners representing banking, energy, telecommunications, semiconductor fabrication and government agencies.
            </p>
          </div>
        </section>

        <section className="exhibit-pkg-section">
          <div className="exhibit-pkg-bg-grid" aria-hidden="true"></div>
          <div className="container" style={{ position: "relative", zIndex: 2 }}>
            <div className="exhibit-pkg-header">
              <div className="exhibit-pkg-heading-col">
                <h2 className="exhibit-pkg-title">Everything in the package</h2>
                <p className="exhibit-pkg-lead">
                  Designed to deliver maximum commercial return with zero unnecessary exhibition overhead.
                </p>
              </div>

              <div className="exhibit-pkg-specs" aria-label="Package specifications">
                <div className="exhibit-pkg-spec">
                  <span className="exhibit-pkg-spec-val">4 SQM</span>
                  <span className="exhibit-pkg-spec-lbl">Floor Space</span>
                </div>
                <div className="exhibit-pkg-spec-divider" aria-hidden="true"></div>
                <div className="exhibit-pkg-spec">
                  <span className="exhibit-pkg-spec-val">4</span>
                  <span className="exhibit-pkg-spec-lbl">Team Passes</span>
                </div>
                <div className="exhibit-pkg-spec-divider" aria-hidden="true"></div>
                <div className="exhibit-pkg-spec">
                  <span className="exhibit-pkg-spec-val">6 MO</span>
                  <span className="exhibit-pkg-spec-lbl">Web Presence</span>
                </div>
              </div>
            </div>

            <div className="exhibit-pkg-grid">
              {packageInclusions.map((item) => (
                <article key={item.num} className="exhibit-pkg-card">
                  <div className="exhibit-pkg-bar" aria-hidden="true"></div>
                  <div className="exhibit-pkg-card-head">
                    <div className="exhibit-pkg-icon" aria-hidden="true">
                      {item.icon}
                    </div>
                    <span className="exhibit-pkg-meta">
                      {item.num} · {item.tag}
                    </span>
                  </div>
                  <h3 className="exhibit-pkg-card-title">{item.title}</h3>
                  <p className="exhibit-pkg-card-desc">{item.desc}</p>
                </article>
              ))}
            </div>

            <div className="exhibit-pkg-footer">
              <div className="exhibit-pkg-footer-note">
                <span className="exhibit-pkg-dot" aria-hidden="true"></span>
                <span>All six deliverables included in the standard exhibition allocation — direct floor access to 500+ vetted buyers.</span>
              </div>
              <a href="#exhibit-form" className="btn btn-primary exhibit-pkg-cta">
                Reserve your space →
              </a>
            </div>
          </div>
        </section>

        <section className="section section-light" id="exhibit-form">
          <div className="container-narrow">
            <FormCard
              title="Reserve your space"
              subtitle="Floor space is allocated strictly in order of confirmation. Complete the form below and our exhibition coordinator will follow up within one working day."
              submitText="Reserve your space"
              followUpNote="Floor space is allocated in order of confirmation. We will follow up within one working day."
            >
              <div className="form-group">
                <label className="form-label">Full name</label>
                <input type="text" className="form-control" required placeholder="e.g. Kelvin Chen" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group">
                  <label className="form-label">Work email</label>
                  <input type="email" className="form-control" required placeholder="kelvin@company.com" />
                </div>
                <div className="form-group">
                  <label className="form-label">Organisation</label>
                  <input type="text" className="form-control" required placeholder="Company name" />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group">
                  <label className="form-label">Job title</label>
                  <input type="text" className="form-control" required placeholder="e.g. Sales Manager" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone number</label>
                  <input type="tel" className="form-control" required placeholder="+60 12-345 6789" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Solutions to be exhibited</label>
                <textarea className="form-control" required placeholder="Describe the hardware, software or consulting capabilities you plan to showcase..."></textarea>
              </div>
            </FormCard>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
