import type { Metadata } from "next";
import Link from "next/link";
import { websitePrivacySections } from "@/lib/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How The Shilingi Times (shilingi.net) handles newsletter, comment, and technical data.",
  alternates: { canonical: "/times/privacy" },
};

const LAST_UPDATED = "December 26, 2026";

export default function TimesPrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="space-y-3 border-b border-[var(--border-subtle)] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
          The Shilingi Times
        </p>
        <h1 className="times-headline text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
          Website Privacy Policy
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">
          Last updated: {LAST_UPDATED}
        </p>
        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
          This policy covers The Shilingi Times website (shilingi.net). Looking
          for the Shilingi Android app policy? View it at{" "}
          <Link
            href="/privacy"
            className="font-semibold text-[var(--accent)] underline"
          >
            shilingi.net/privacy
          </Link>
          .
        </p>
      </div>

      <div className="space-y-8">
        {websitePrivacySections.map((section, index) => (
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
