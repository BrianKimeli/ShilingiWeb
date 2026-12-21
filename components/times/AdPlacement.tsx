import React from "react";
import { Sparkles, ExternalLink, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";
import type { SponsorItem, SponsorPlacement } from "@/lib/types";

type AdPlacementProps = {
  type?: SponsorPlacement | "rectangle";
  slotId?: string;
  sponsor?: SponsorItem | null;
  className?: string;
};

export default function AdPlacement({
  type = "rectangle",
  slotId,
  sponsor = null,
  className = "",
}: AdPlacementProps) {
  const adClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  // 1. Production Google AdSense Unit (only when configured)
  if (adClientId && slotId) {
    return (
      <aside
        aria-label="Advertisement"
        className={`my-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-2 text-center ${className}`}
      >
        <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
          Advertisement
        </span>
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={adClientId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  // 2. Real CMS-managed sponsor only, never render placeholder banners
  if (!sponsor) {
    return null;
  }

  if (type === "leaderboard") {
    return (
      <aside
        aria-label="Sponsored Partner"
        className={`my-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 sm:p-5 ${className}`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-white">
              <TrendingUp className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  {sponsor.badge}
                </span>
                <span className="text-[11px] text-[var(--ink-muted)]">{sponsor.name}</span>
              </div>
              <h4 className="times-headline mt-0.5 text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                {sponsor.title}
              </h4>
              <p className="hidden text-xs text-[var(--ink-secondary)] sm:block">
                {sponsor.description}
              </p>
            </div>
          </div>

          <a
            href={sponsor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-bold text-white transition hover:bg-[var(--accent-hover)]"
          >
            <span>{sponsor.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </aside>
    );
  }

  if (type === "in-article") {
    return (
      <aside
        aria-label="Sponsored Insight"
        className={`my-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 sm:p-5 ${className}`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2 text-xs text-[var(--ink-muted)]">
          <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[var(--accent)]">
            <ShieldCheck className="h-3.5 w-3.5" /> {sponsor.badge}
          </span>
          <span className="text-[11px]">{sponsor.name}</span>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h4 className="times-headline text-base font-bold text-[var(--ink-primary)]">
              {sponsor.title}
            </h4>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--ink-secondary)]">
              {sponsor.description}
            </p>
          </div>
          <a
            href={sponsor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)]"
          >
            {sponsor.ctaLabel} <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </aside>
    );
  }

  if (type === "sponsored") {
    return (
      <aside
        aria-label="Sponsored Partner"
        className={`my-8 rounded-xl border border-amber-500/25 bg-amber-50/60 p-5 dark:bg-amber-950/20 ${className}`}
      >
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            {sponsor.badge}
          </span>
          <span className="font-bold">{sponsor.name}</span>
        </div>
        <h4 className="times-headline mt-2 text-lg font-bold text-[var(--ink-primary)]">
          {sponsor.title}
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {sponsor.description}
        </p>
        <a
          href={sponsor.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)] hover:underline"
        >
          {sponsor.ctaLabel} <ExternalLink className="h-3 w-3" />
        </a>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Sponsored Partner"
      className={`my-6 flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-5 text-center ${className}`}
    >
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
          {sponsor.badge} · {sponsor.name}
        </span>
        <h4 className="times-headline mt-2 text-sm font-bold text-[var(--ink-primary)]">
          {sponsor.title}
        </h4>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {sponsor.description}
        </p>
      </div>
      <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
        <a
          href={sponsor.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded-lg bg-[var(--accent)] py-2 text-xs font-bold text-white transition hover:bg-[var(--accent-hover)]"
        >
          {sponsor.ctaLabel}
        </a>
      </div>
    </aside>
  );
}
