"use client";

import React, { useState } from "react";
import { ArrowRightIcon, CheckIcon } from "./Icons";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@") || !trimmed.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section id="newsletter" className="py-14 sm:py-16 bg-white border-t border-store-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-store-cream border border-store-border p-8 sm:p-12 text-center">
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

          {submitted ? (
            <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-store-sage text-store-forest text-sm font-semibold">
              <CheckIcon className="w-4 h-4" />
              <span>Thanks for subscribing! Watch your inbox for 10% off.</span>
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
                className="flex-1 rounded-full border border-store-border bg-white px-5 py-3 text-sm text-store-ink placeholder:text-store-muted focus:outline-none focus:border-store-forest"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-store-forest hover:bg-store-forest-dark text-white px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Subscribe</span>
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
