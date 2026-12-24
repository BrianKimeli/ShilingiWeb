"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2, ArrowRight, Loader2 } from "lucide-react";

type NewsletterBoxProps = {
  compact?: boolean;
};

export default function NewsletterBox({ compact = false }: NewsletterBoxProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source: "morning-brief" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not complete your signup. Please try again.");
        return;
      }
      setSubmittedMessage(
        data?.message || "You are on the list. We will email you when the briefing launches."
      );
      setEmail("");
    } catch {
      setError("Network error while subscribing. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (compact) {
    return (
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
        <div className="flex items-center gap-2 text-[var(--accent)]">
          <Mail className="h-4 w-4" />
          <span className="text-[11px] font-bold uppercase tracking-[0.12em]">
            Shilingi Times email list
          </span>
        </div>
        <h3 className="times-headline mt-2 text-base font-bold text-[var(--ink-primary)]">
          Get the next Shilingi briefing
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
          Join the list and we will email you when the briefing is available.
        </p>

        {submittedMessage ? (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-2.5 text-xs font-medium text-[var(--ink-primary)]">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            <span>{submittedMessage}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-3 space-y-2">
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-hidden transition focus:border-[var(--accent)] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Joining...
                </>
              ) : (
                <>
                  Join the list <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </form>
        )}

        {error && <p className="mt-2 text-[11px] font-medium text-rose-500">{error}</p>}
      </section>
    );
  }

  return (
    <section className="my-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-6 sm:p-8">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Mail className="h-5 w-5" />
        </div>
        <h2 className="times-headline text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
          The Shilingi Morning Brief
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          Join the list for practical money notes, Treasury updates, and chama insights when the
          briefing launches.
        </p>

        {submittedMessage ? (
          <div className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-3.5 text-sm font-medium text-[var(--ink-primary)]">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span>{submittedMessage}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex flex-col items-center gap-2.5 sm:flex-row">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-hidden transition focus:border-[var(--accent)] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Joining...
                </>
              ) : (
                <>
                  Join the list <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        )}

        {error && <p className="mt-2.5 text-xs font-medium text-rose-500">{error}</p>}

        <p className="mt-3 text-xs text-[var(--ink-muted)]">
          No briefing emails are sent yet. You can ask us to remove your address at any time.
        </p>
      </div>
    </section>
  );
}
