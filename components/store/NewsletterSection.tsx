"use client";

import React, { useState } from "react";
import { ArrowRightIcon, CheckIcon } from "./Icons";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@") || !trimmed.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to subscribe right now.");
        return;
      }
      setSubmittedMessage(
        data?.message || "Thanks for subscribing! Watch your inbox for 10% off."
      );
      setEmail("");
    } catch {
      setError("Network error while subscribing. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="newsletter"
      className="scroll-mt-16 py-14 sm:py-16 bg-white border-t border-store-border"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-store-cream border border-store-border p-6 sm:p-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-store-maple">
            Stay Connected
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-store-ink mt-2">
            Subscribe to our emails
          </h2>
          <p className="text-sm sm:text-base text-store-muted mt-2 max-w-xl mx-auto">
            Get early access to seasonal wellness bundles, restock alerts, and
            exclusive subscriber offers.
          </p>

          {submittedMessage ? (
            <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-store-sage text-store-forest text-sm font-semibold">
              <CheckIcon className="w-4 h-4" />
              <span>{submittedMessage}</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-6 max-w-md mx-auto flex flex-col sm:flex-row gap-3"
              noValidate
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 rounded-full border border-store-border bg-white px-5 py-3 text-base sm:text-sm text-store-ink placeholder:text-store-muted focus:outline-none focus:border-store-forest"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-store-forest hover:bg-store-forest-dark disabled:opacity-60 text-white px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>{submitting ? "Saving..." : "Subscribe"}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </form>
          )}

          {error && (
            <p className="mt-3 text-xs font-medium text-store-maple">{error}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
