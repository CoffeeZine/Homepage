import React from "react";
import Link from "next/link";
import { AUTHOR_PROFILE, buildAuthorSchema } from "../../lib/seo";
import { CheckIcon } from "./Icons";

interface AuthorBioProps {
  compact?: boolean;
  includeSchema?: boolean;
}

const AuthorBio = ({
  compact = false,
  includeSchema = true,
}: AuthorBioProps) => {
  const authorSchema = includeSchema ? buildAuthorSchema() : null;

  if (compact) {
    return (
      <aside
        aria-label="Product Sourcing and Label Verification"
        className="rounded-2xl bg-store-cream border border-store-border p-4 sm:p-5 flex items-start gap-3.5"
      >
        {authorSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }}
          />
        )}
        <div
          aria-hidden="true"
          className="w-11 h-11 rounded-full bg-store-forest text-white font-extrabold text-xs flex items-center justify-center shrink-0"
        >
          {AUTHOR_PROFILE.shortBadge}
        </div>
        <div className="min-w-0 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-store-forest">
            Editorial &amp; Quality Review
          </p>
          <p className="text-sm font-bold text-store-ink">
            Verified by {AUTHOR_PROFILE.name}
          </p>
          <p className="text-xs text-store-muted">
            {AUTHOR_PROFILE.credentials} · Updated {AUTHOR_PROFILE.reviewedDate}
          </p>
          <Link
            href="/#author-bio"
            className="inline-block text-xs font-semibold text-store-forest hover:underline pt-0.5"
          >
            Read our review standards →
          </Link>
        </div>
      </aside>
    );
  }

  return (
    <section
      id="author-bio"
      aria-labelledby="author-bio-heading"
      className="scroll-mt-16 py-12 sm:py-16 bg-store-cream/60 border-t border-store-border"
    >
      {authorSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }}
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-store-border p-6 sm:p-10 shadow-sm flex flex-col md:flex-row items-start gap-6 sm:gap-8">
          <div className="flex items-center gap-4 md:flex-col md:items-center md:w-44 shrink-0">
            <div
              role="img"
              aria-label={`Emblem for ${AUTHOR_PROFILE.name}`}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-store-forest to-store-forest-dark text-white text-lg sm:text-xl font-extrabold flex items-center justify-center shadow-sm"
            >
              {AUTHOR_PROFILE.shortBadge}
            </div>
            <div className="md:text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-store-sage text-store-forest text-[11px] font-semibold">
                <CheckIcon className="w-3 h-3" />
                In-House Review
              </span>
              <p className="text-xs text-store-muted mt-1.5">
                {AUTHOR_PROFILE.location}
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-store-forest">
                Editorial &amp; Sourcing Standards
              </p>
              <h2
                id="author-bio-heading"
                className="text-xl sm:text-2xl font-extrabold text-store-ink mt-1"
              >
                {AUTHOR_PROFILE.name}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-store-maple mt-0.5">
                {AUTHOR_PROFILE.role} · {AUTHOR_PROFILE.credentials}
              </p>
            </div>

            <p className="text-sm text-store-muted leading-relaxed">
              {AUTHOR_PROFILE.bio}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {AUTHOR_PROFILE.specialties.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 rounded-full bg-store-cream border border-store-border text-xs font-semibold text-store-ink"
                >
                  {topic}
                </span>
              ))}
            </div>

            <p className="text-xs text-store-muted pt-2 border-t border-store-border">
              Catalog &amp; ingredient standard review:{" "}
              <time dateTime={AUTHOR_PROFILE.reviewedDate}>
                {AUTHOR_PROFILE.reviewedDate}
              </time>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorBio;
