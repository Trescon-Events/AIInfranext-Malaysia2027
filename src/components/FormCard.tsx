"use client";

import React, { useState } from "react";

interface FormCardProps {
  title: string;
  subtitle: string;
  submitText: string;
  children: React.ReactNode;
  followUpNote?: string;
}

export default function FormCard({
  title,
  subtitle,
  submitText,
  children,
  followUpNote,
}: FormCardProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  if (submitted) {
    return (
      <div
        className="form-card"
        style={{
          textAlign: "center",
          background: "#0B111E",
          border: "1px solid rgba(46, 232, 209, 0.4)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: "12px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--aqua)",
            marginBottom: "8px",
          }}
        >
          Submission Received
        </div>
        <h3 style={{ color: "#FFFFFF", fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>
          Thank you for your submission
        </h3>
        <p style={{ color: "#CBD5E1", fontSize: "14px", margin: "0 auto", textAlign: "center" }}>
          Your details have been securely recorded. Our team will review your enquiry and follow up within the specified timeframe.
        </p>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h2 style={{ color: "#FFFFFF", fontSize: "24px", fontWeight: 700, marginBottom: "8px", lineHeight: 1.25 }}>
        {title}
      </h2>
      <p style={{ fontSize: "14px", color: "#94A3B8", marginBottom: "28px", lineHeight: 1.55, maxWidth: "none" }}>
        {subtitle}
      </p>

      <form onSubmit={handleSubmit}>
        {children}
        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%", padding: "14px", fontSize: "15px", marginTop: "12px" }}
          disabled={submitting}
        >
          {submitting ? "Submitting..." : submitText}
        </button>
        {followUpNote && (
          <div style={{ textAlign: "center", fontSize: "12px", color: "#94A3B8", marginTop: "14px" }}>
            {followUpNote}
          </div>
        )}
      </form>
    </div>
  );
}
