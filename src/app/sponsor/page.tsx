import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FindRowAccordion from "@/components/FindRowAccordion";
import WhySponsorSection from "@/components/WhySponsorSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sponsorship",
  description: "Position your infrastructure in front of enterprise workload owners. Request the sponsorship prospectus for AI InfraNext | Malaysia 2027.",
};

export default function SponsorPage() {
  return (
    <>
      <Header />

      <main>
        <section className="section section-dark">
          <div className="container">
            <h1 style={{ color: "#FFFFFF", marginBottom: "18px" }}>Be in the room where enterprise infrastructure gets specified</h1>
            <p style={{ fontSize: "18px", color: "#C9DCEC", maxWidth: "76ch", lineHeight: 1.6, marginBottom: "28px" }}>
              Malaysia approved US$22.8B in data-centre and cloud investments in the first half of 2026 alone. The enterprise workloads, compute architectures, power strategies and security frameworks that will define that capacity are being decided now.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              <Link href="/sponsor-enquiry/" className="btn btn-primary">
                Enquire Now →
              </Link>
              <span className="meta-line" style={{ color: "var(--aqua)" }}>20–21 July 2027 · Kuala Lumpur, Malaysia</span>
            </div>
          </div>
        </section>

        <section className="section section-light">
          <div className="container">
            <h2>You are not buying an audience. You are buying relevance.</h2>
            <p style={{ fontSize: "16px", maxWidth: "76ch" }}>
              Sponsors at AI InfraNext are not buying attendance volume. They are buying three things, in this order: authority on the agenda, access to qualified enterprise decision-makers, and structured visibility across Malaysia&apos;s infrastructure ecosystem.
            </p>
            <p style={{ fontSize: "15px", color: "var(--grey)", maxWidth: "76ch" }}>
              Exhibition space is 9 SQM at every tier other than Lead. Floor space is deliberately not the primary product.
            </p>
          </div>
        </section>

        <section className="section section-wash">
          <div className="container">
            <div className="buyer-groups-header">
              <h2>Five groups. Your buyers are across all of them.</h2>
              <p className="buyer-groups-sub">
                Every commercial conversation at AI InfraNext spans the interlocking decision-makers specifying, powering, regulating and financing Malaysia&apos;s AI infrastructure.
              </p>
            </div>

            <div className="buyer-groups-grid">
              {/* 01 · Workload Owners */}
              <article className="buyer-group-card buyer-group-top">
                <div className="buyer-group-top-bar" aria-hidden="true"></div>
                <div className="buyer-group-head">
                  <span className="buyer-group-num">01</span>
                  <div className="buyer-group-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="4" width="16" height="16" rx="2" />
                      <rect x="9" y="9" width="6" height="6" />
                      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                    </svg>
                  </div>
                </div>
                <h3 className="buyer-group-title">Workload Owners</h3>
                <p className="buyer-group-desc">
                  CIOs, CTOs, CISOs, Heads of AI &amp; Infrastructure specifying production compute
                </p>
              </article>

              {/* 02 · Compute Providers */}
              <article className="buyer-group-card buyer-group-top">
                <div className="buyer-group-top-bar" aria-hidden="true"></div>
                <div className="buyer-group-head">
                  <span className="buyer-group-num">02</span>
                  <div className="buyer-group-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                    </svg>
                  </div>
                </div>
                <h3 className="buyer-group-title">Compute Providers</h3>
                <p className="buyer-group-desc">
                  Hyperscalers, GPU clouds and accelerated infrastructure architects
                </p>
              </article>

              {/* 03 · Facility Operators */}
              <article className="buyer-group-card buyer-group-top">
                <div className="buyer-group-top-bar" aria-hidden="true"></div>
                <div className="buyer-group-head">
                  <span className="buyer-group-num">03</span>
                  <div className="buyer-group-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="7" rx="1.5" />
                      <rect x="2" y="14" width="20" height="7" rx="1.5" />
                      <path d="M6 6.5h.01M6 17.5h.01M14 6.5h4M14 17.5h4" />
                    </svg>
                  </div>
                </div>
                <h3 className="buyer-group-title">Facility Operators</h3>
                <p className="buyer-group-desc">
                  Campus developers, colocation operators, national grid planners
                </p>
              </article>

              {/* 04 · Government, Ministries & Agencies */}
              <article className="buyer-group-card buyer-group-bottom">
                <div className="buyer-group-top-bar" aria-hidden="true"></div>
                <div className="buyer-group-head">
                  <span className="buyer-group-num">04</span>
                  <div className="buyer-group-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 21h18M4 18h16M6 18V9M10 18V9M14 18V9M18 18V9M12 2L3 7h18l-9-5Z" />
                    </svg>
                  </div>
                </div>
                <h3 className="buyer-group-title">Government, Ministries &amp; Agencies</h3>
                <p className="buyer-group-desc">
                  Ministries, National AI Office, CyberSecurity Malaysia, MIDA, digital regulators
                </p>
              </article>

              {/* 05 · Capital Partners */}
              <article className="buyer-group-card buyer-group-bottom">
                <div className="buyer-group-top-bar" aria-hidden="true"></div>
                <div className="buyer-group-head">
                  <span className="buyer-group-num">05</span>
                  <div className="buyer-group-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 3v18h18" />
                      <path d="M7 15l4-4 3 3 6-7" />
                      <path d="M16 7h4v4" />
                    </svg>
                  </div>
                </div>
                <h3 className="buyer-group-title">Capital Partners</h3>
                <p className="buyer-group-desc">
                  Sovereign wealth funds, private equity, infrastructure project finance
                </p>
              </article>
            </div>

            <div className="stat-grid" style={{ boxShadow: "none", marginTop: "32px" }}>
              <div className="stat-card"><div className="stat-number">500+</div><div className="stat-label">Delegates</div></div>
              <div className="stat-card"><div className="stat-number">40+</div><div className="stat-label">Speakers</div></div>
              <div className="stat-card"><div className="stat-number">2</div><div className="stat-label">Days</div></div>
              <div className="stat-card"><div className="stat-number">4</div><div className="stat-label">Pillars</div></div>
            </div>

            <div style={{ background: "var(--paper)", borderLeft: "4px solid var(--cyan)", padding: "16px 22px", borderRadius: "0 10px 10px 0", marginTop: "24px", border: "1px solid var(--line)", borderLeftWidth: "4px", borderLeftColor: "var(--cyan)" }}>
              <p style={{ fontSize: "13.5px", color: "var(--grey)", margin: 0, maxWidth: "none" }}>
                Senior enterprise, government and selected infrastructure-investor delegates attend by invitation and qualification. Technology-provider participation is controlled through sponsorship and a limited paid Business Pass.
              </p>
            </div>
          </div>
        </section>

        <FindRowAccordion />

        {/* Seven ways to participate — Hidden per request
        <section className="section section-wash">
          <div className="container">
            <h2>Seven ways to participate</h2>
            <p style={{ marginBottom: "28px" }}>Structured tiers designed around agenda authority, target account access, and qualified enterprise visibility.</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderTop: "3px solid var(--cyan)", borderRadius: "var(--radius)", padding: "24px" }}>
                <h3 style={{ fontSize: "18px", color: "var(--navy)", marginBottom: "6px" }}>Lead</h3>
                <p style={{ fontSize: "13.5px", color: "var(--grey)", margin: 0 }}>
                  Own the summit. Dominant stage presence, dedicated press release, and the only tier that includes an exclusive CXO Boardroom built around your target account list.
                </p>
              </div>

              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderTop: "3px solid var(--cobalt)", borderRadius: "var(--radius)", padding: "24px" }}>
                <h3 style={{ fontSize: "18px", color: "var(--navy)", marginBottom: "6px" }}>Platinum</h3>
                <p style={{ fontSize: "13.5px", color: "var(--grey)", margin: 0 }}>
                  Keynote and panel authority, plus visibility of the delegate list before the doors open.
                </p>
              </div>

              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderTop: "3px solid var(--grey)", borderRadius: "var(--radius)", padding: "24px" }}>
                <h3 style={{ fontSize: "18px", color: "var(--navy)", marginBottom: "6px" }}>Gold</h3>
                <p style={{ fontSize: "13.5px", color: "var(--grey)", margin: 0 }}>
                  A keynote slot and the ability to nominate priority target accounts for curated invitation.
                </p>
              </div>

              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderTop: "3px solid var(--line)", borderRadius: "var(--radius)", padding: "24px" }}>
                <h3 style={{ fontSize: "18px", color: "var(--navy)", marginBottom: "6px" }}>Silver</h3>
                <p style={{ fontSize: "13.5px", color: "var(--grey)", margin: 0 }}>
                  A panel seat and a branded exhibition presence on the showcase floor.
                </p>
              </div>

              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderTop: "3px solid var(--line)", borderRadius: "var(--radius)", padding: "24px" }}>
                <h3 style={{ fontSize: "18px", color: "var(--navy)", marginBottom: "6px" }}>Bronze</h3>
                <p style={{ fontSize: "13.5px", color: "var(--grey)", margin: 0 }}>
                  Ecosystem presence in the room where Malaysia&apos;s AI infrastructure meets enterprise demand.
                </p>
              </div>

              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderTop: "3px solid var(--cyan)", borderRadius: "var(--radius)", padding: "24px" }}>
                <h3 style={{ fontSize: "18px", color: "var(--navy)", marginBottom: "6px" }}>CXO Boardroom Partner</h3>
                <p style={{ fontSize: "13.5px", color: "var(--grey)", margin: 0 }}>
                  Up to 15 qualified decision-makers, selected by you, in a closed room you moderate. Available standalone or included in Lead.
                </p>
              </div>

              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderTop: "3px solid var(--grey)", borderRadius: "var(--radius)", padding: "24px" }}>
                <h3 style={{ fontSize: "18px", color: "var(--navy)", marginBottom: "6px" }}>Exhibitor</h3>
                <p style={{ fontSize: "13.5px", color: "var(--grey)", margin: 0 }}>
                  Branded exhibition space on the floor connecting you directly with 500+ enterprise decision-makers.
                </p>
              </div>
            </div>

            <p style={{ fontFamily: "var(--mono)", fontSize: "12px", color: "var(--grey)", marginTop: "20px" }}>
              Delegate details are shared only where the delegate has consented at registration.
            </p>
          </div>
        </section>
        */}

        <WhySponsorSection />
      </main>

      <Footer />
    </>
  );
}
