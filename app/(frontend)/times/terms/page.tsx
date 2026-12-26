import type { Metadata } from "next";
import Link from "next/link";
import { websiteTermsSections } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for reading and participating on The Shilingi Times (shilingi.net).",
  alternates: { canonical: "/times/terms" },
};

const LAST_UPDATED = "December 26, 2026";

export default function TimesTermsPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="space-y-3 border-b border-[var(--border-subtle)] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
          The Shilingi Times
        </p>
        <h1 className="times-headline text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
          Website Terms of Service
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">
          Last updated: {LAST_UPDATED}
        </p>
        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
          These terms cover The Shilingi Times website (shilingi.net). Looking
          for the Shilingi Android app terms? View them at{" "}
          <Link
            href="/terms"
            className="font-semibold text-[var(--accent)] underline"
          >
            shilingi.net/terms
          </Link>
          .
        </p>
      </div>

      <div className="space-y-8">
        {websiteTermsSections.map((section, index) => (
          <section key={index} className="space-y-2">
            <h2 className="text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
              {section.title}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {section.content}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
