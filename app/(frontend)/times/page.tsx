import Link from "next/link";
import { HeroArticle } from "@/components/times/ArticleCard";
import TimesFeedClient from "@/components/times/TimesFeedClient";
import NewsletterBox from "@/components/times/NewsletterBox";
import AppConversionCard from "@/components/times/AppConversionCard";
import AdPlacement from "@/components/times/AdPlacement";
import JsonLd from "@/components/JsonLd";
import { getPublishedArticles, getActiveSponsor } from "@/lib/payload-articles";
import { categoriesList } from "@/lib/articles";
import { websiteJsonLd } from "@/lib/seo";
import { TrendingUp } from "lucide-react";

export const revalidate = 60;

export default async function TimesHomePage() {
  const [articleList, leaderboardSponsor] = await Promise.all([
    getPublishedArticles(),
    getActiveSponsor("leaderboard"),
  ]);

  const featured = articleList.find((a) => a.featured) || articleList[0];
  const remaining = featured
    ? articleList.filter((a) => a.slug !== featured.slug)
    : [];

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-5 sm:px-6 sm:pt-6">
        {/* Compact Hero + Most Read Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {featured && <HeroArticle article={featured} />}
          </div>

          <aside className="flex flex-col gap-5 lg:col-span-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4">
              <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-2.5">
                <TrendingUp className="h-3.5 w-3.5 text-[var(--accent)]" />
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                  Most Read
                </h3>
              </div>
              <div className="mt-3 divide-y divide-[var(--border-subtle)]">
                {articleList.slice(1, 5).map((art, idx) => (
                  <Link
                    key={art.slug}
                    href={`/times/${art.slug}`}
                    className="group block py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-serif text-lg font-bold leading-none text-[var(--accent)]/60">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                          {art.category}
                        </p>
                        <h4 className="times-headline mt-0.5 line-clamp-2 text-sm font-bold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent)]">
                          {art.title}
                        </h4>
                        <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                          {art.readTimeMinutes} min read
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <NewsletterBox compact />
          </aside>
        </div>

        <AdPlacement type="leaderboard" sponsor={leaderboardSponsor} />

        <TimesFeedClient articles={remaining} categories={categoriesList} />

        <AppConversionCard />
      </main>
    </>
  );
}
