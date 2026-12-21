"use client";

import React, { useState } from "react";
import {
  HeartHandshake,
  CheckCircle,
  X,
  Smartphone,
  ExternalLink,
  Copy,
  Check,
  Mail,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import type { PlatformSupportSettings } from "@/lib/types";

type SupportModalProps = {
  settings: PlatformSupportSettings;
  isOpen: boolean;
  onClose: () => void;
};

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5">
      <div className="min-w-0">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
          {label}
        </span>
        <span className="block truncate font-mono text-sm font-bold text-[var(--ink-primary)]">
          {value}
        </span>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[var(--accent)]" /> Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" /> Copy
          </>
        )}
      </button>
    </div>
  );
}

export function SupportPlatformModal({ settings, isOpen, onClose }: SupportModalProps) {
  if (!isOpen) return null;

  const hasMpesa = Boolean(settings.mpesaPaybill || settings.mpesaTill);
  const hasLink = Boolean(settings.supportUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 text-[var(--ink-primary)] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--ink-muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <HeartHandshake className="h-5 w-5" />
          </div>
          <div>
            <h3 className="times-headline text-lg font-bold text-[var(--ink-primary)]">
              {settings.supportHeadline}
            </h3>
            <p className="text-xs text-[var(--ink-muted)]">Reader-backed platform</p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {settings.supportDescription}
        </p>

        <div className="mt-5 space-y-3">
          {hasMpesa && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                <Smartphone className="h-3.5 w-3.5" /> M-Pesa Direct
              </div>
              {settings.mpesaPaybill && (
                <CopyRow label="Paybill Number" value={settings.mpesaPaybill} />
              )}
              {settings.mpesaAccount && (
                <CopyRow label="Account Name" value={settings.mpesaAccount} />
              )}
              {settings.mpesaTill && (
                <CopyRow label="Buy Goods Till" value={settings.mpesaTill} />
              )}
            </div>
          )}

          {hasLink && settings.supportUrl && (
            <a
              href={settings.supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-3 text-sm font-bold text-white transition hover:bg-[var(--accent-hover)]"
            >
              <span>Support Online</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function SubscribeInsiderModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "insider-modal" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not complete your signup. Please try again.");
        return;
      }
      setStatusMessage(data?.message || "You are subscribed to The Shilingi Times.");
      setSubscribed(true);
    } catch {
      setError("Network error while subscribing. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 text-[var(--ink-primary)] shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--ink-muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
        >
          <X className="h-5 w-5" />
        </button>

        {subscribed ? (
          <div className="py-5 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              <CheckCircle className="h-7 w-7" />
            </div>
            <h3 className="times-headline text-2xl font-bold text-[var(--ink-primary)]">
              You are subscribed
            </h3>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              {statusMessage} We added <strong>{email}</strong> to the list.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubscribed(false);
                setEmail("");
                onClose();
              }}
              className="mt-6 w-full rounded-xl bg-[var(--accent)] py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
            >
              Continue Reading
            </button>
          </div>
        ) : (
          <div>
            <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent)]">
              Free Briefing
            </span>

            <h3 className="times-headline mt-3 text-2xl font-bold text-[var(--ink-primary)]">
              The Shilingi Dispatch
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Plain-English money talk, Treasury and MMF updates, and practical business insights sent to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="mt-5 space-y-3.5">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
                  Email Address
                </label>
                <div className="mt-1.5 flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-2.5 focus-within:border-[var(--accent)]">
                  <Mail className="mr-2 h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-sm text-[var(--ink-primary)] outline-hidden"
                  />
                </div>
              </div>

              {error && <p className="text-xs font-medium text-rose-500">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-3 text-sm font-bold text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-50"
              >
                <span>{loading ? "Joining..." : "Subscribe Free"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--ink-muted)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>No spam. Unsubscribe anytime.</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
