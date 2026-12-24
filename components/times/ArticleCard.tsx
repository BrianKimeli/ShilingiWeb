import Link from "next/link";
import { Sparkles, Clock } from "lucide-react";
import type { Article } from "@/lib/articles";

export function AuthorLine({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--ink-muted)]">
      <span className="font-semibold text-[var(--ink-secondary)]">{article.author}</span>
      <span aria-hidden="true">·</span>
      <span>{article.date}</span>
      <span aria-hidden="true">·</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3 w-3" />
        {article.readTimeMinutes} min read
      </span>
    </div>
  );
}

export function HeroArticle({ article }: { article: Article }) {
  return (
    <Link href={`/times/${article.slug}`} className="group block active:scale-[0.995] transition-transform">
      <article className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] transition-all duration-200 hover:border-[var(--accent)]/50 hover:shadow-[0_0_18px_var(--accent-glow)] active:border-[var(--accent)]/70 active:shadow-[0_0_18px_var(--accent-glow)]">
        {article.coverImage ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--surface-subtle)] lg:aspect-[3/2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.coverImage}
              alt={article.coverImageAlt || article.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div className="h-1 w-full bg-[var(--accent)]" />
        )}

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-sm bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              Lead Story
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
              {article.category}
            </span>
            {article.isPremium && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                <Sparkles className="h-3 w-3" /> Insider
              </span>
            )}
          </div>

          <h2 className="times-headline mt-3 text-2xl font-bold leading-snug text-[var(--ink-primary)] transition-all duration-200 group-hover:text-[var(--accent)] group-hover:[text-shadow:0_0_12px_var(--accent-glow)] group-active:text-[var(--accent)] group-active:[text-shadow:0_0_14px_var(--accent-glow)] sm:text-[1.95rem]">
            {article.title}
          </h2>

          <p className="mt-2.5 line-clamp-2 max-w-2xl font-serif text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
            {article.description}
          </p>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
            <AuthorLine article={article} />
            <span className="hidden shrink-0 text-xs font-bold text-[var(--accent)] sm:inline">
              Read story →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export function ArticleRow({ article }: { article: Article }) {
  return (
    <Link
      href={`/times/${article.slug}`}
      className="group block h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 transition-all duration-200 hover:border-[var(--accent)]/50 hover:shadow-[0_0_14px_var(--accent-glow)] active:scale-[0.99] active:border-[var(--accent)]/70 active:shadow-[0_0_16px_var(--accent-glow)] sm:p-5"
    >
      <article className="flex h-full flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                {article.category}
              </span>
              {article.isPremium && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                  <Sparkles className="h-3 w-3" /> Insider
                </span>
              )}
            </div>
            <h3 className="times-headline mt-1.5 text-lg font-bold leading-snug text-[var(--ink-primary)] transition-all duration-200 group-hover:text-[var(--accent)] group-hover:[text-shadow:0_0_12px_var(--accent-glow)] group-active:text-[var(--accent)] group-active:[text-shadow:0_0_14px_var(--accent-glow)]">
              {article.title}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {article.description}
            </p>
          </div>

          {article.coverImage && (
            <div className="h-18 w-22 shrink-0 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] sm:h-20 sm:w-24">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.coverImage}
                alt={article.coverImageAlt || article.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
          )}
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-2.5">
          <AuthorLine article={article} />
        </div>
      </article>
    </Link>
  );
}

export function SectionDivider({ label }: { label: string }) {
  return (
    <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
        {label}
      </h2>
    </div>
  );
}
