import Link from "next/link";
import { getPublishedArticles } from "@/lib/payload-articles";
import { ArrowRight } from "lucide-react";

export default async function TimesPreview() {
  const articles = await getPublishedArticles();
  const picks = articles.slice(0, 3);

  return (
    <section className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              The Shilingi Times
            </span>
            <h2 className="times-masthead mt-1 text-2xl font-bold italic text-[var(--ink-primary)] sm:text-3xl">
              Plain Money Talk for East Africa
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              Practical stories on budgeting, chamas, Treasury bills, Money Market Funds, and building wealth over time.
            </p>
          </div>
          <Link
            href="/times"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
          >
            Read the Times <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {picks.map((article) => (
            <Link
              key={article.slug}
              href={`/times/${article.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 transition hover:border-[var(--accent)]/50"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
                  {article.category}
                </p>
                <h3 className="times-headline mt-1.5 text-base font-bold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent)]">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {article.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--ink-muted)]">
                <span>{article.date}</span>
                <span>{article.readTimeMinutes} min read</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
