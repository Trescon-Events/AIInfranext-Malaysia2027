"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ExecutiveBriefingBand() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmittedEmail(trimmed);
    setEmail("");
  };

  return (
    <section className="section section-light briefing-section">
      <div className="container">
        <div className="briefing-panel">
          {/* Decorative top hairline & ambient blueprint grid */}
          <div className="briefing-top-hairline" aria-hidden="true"></div>
          <div className="briefing-bg-grid" aria-hidden="true"></div>
          <div className="briefing-bg-glow" aria-hidden="true"></div>

          <div className="briefing-panel-inner">
            {/* Left: Editorial Overview */}
            <div className="briefing-copy">
              <div className="briefing-badge">
                <span className="briefing-badge-dot" aria-hidden="true"></span>
                Executive Briefing
              </div>

              <h2 className="briefing-heading">Follow the build</h2>

              <p className="briefing-lead">
                Executive briefings and market analysis on the infrastructure decisions moving Malaysia&apos;s AI deployment from announced to operational.
              </p>

              <div className="briefing-highlights">
                <span className="briefing-highlight-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M20 6L9 17L4 12" stroke="#2EE8D1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Programme releases
                </span>
                <span className="briefing-highlight-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M20 6L9 17L4 12" stroke="#2EE8D1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Speaker announcements
                </span>
                <span className="briefing-highlight-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M20 6L9 17L4 12" stroke="#2EE8D1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Malaysia market briefs
                </span>
              </div>
            </div>

            {/* Right: Interactive Glass Subscription Module */}
            <div className="briefing-form-box">
              {submittedEmail ? (
                <div className="briefing-success" role="status" aria-live="polite">
                  <div className="briefing-success-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17L4 12" stroke="#2EE8D1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="briefing-success-title">You&apos;re on the briefing list</div>
                  <p className="briefing-success-text">
                    Executive briefings and programme updates will be delivered to{" "}
                    <strong>{submittedEmail}</strong>.
                  </p>
                  <button
                    type="button"
                    className="briefing-reset-btn"
                    onClick={() => setSubmittedEmail(null)}
                  >
                    Use a different email
                  </button>
                </div>
              ) : (
                <>
                  <label htmlFor="briefing-work-email" className="briefing-input-label">
                    Work email address
                  </label>
                  <form className="briefing-input-row" onSubmit={handleSubmit}>
                    <div className="briefing-input-wrap">
                      <svg
                        className="briefing-mail-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
                        <path d="M4 7L12 13L20 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <input
                        id="briefing-work-email"
                        type="email"
                        className="briefing-input"
                        placeholder="Work email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary briefing-submit-btn">
                      Subscribe →
                    </button>
                  </form>
                  <p className="briefing-privacy">
                    No marketing noise. Unsubscribe at any time. Read our{" "}
                    <Link href="/privacy/" className="briefing-privacy-link">
                      privacy policy
                    </Link>
                    .
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
