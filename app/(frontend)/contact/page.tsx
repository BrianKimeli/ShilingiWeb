import type { Metadata } from "next";
import TimesHeader from "@/components/TimesHeader";
import TimesFooter from "@/components/TimesFooter";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Partnerships",
  description:
    "Reach The Shilingi Times desk for advertising, sponsorships, partnerships, or editorial tips.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--ink-primary)]">
      <TimesHeader />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 space-y-3 border-b border-[var(--border-subtle)] pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            Partnerships &amp; Editorial Desk
          </p>
          <h1 className="times-headline text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Contact &amp; Partnerships
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Interested in sponsoring The Shilingi Times, pitching a story, or
            exploring a regional partnership? Submit your enquiry below and you
            will receive a reference code immediately.
          </p>
        </div>

        <ContactForm />
      </main>
      <TimesFooter />
    </div>
  );
}
