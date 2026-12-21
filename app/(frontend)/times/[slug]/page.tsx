import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleReaderShell from "@/components/times/ArticleReaderShell";
import AppConversionCard from "@/components/times/AppConversionCard";
import AdPlacement from "@/components/times/AdPlacement";
import ReadingProgressBar from "@/components/times/ReadingProgressBar";
import JsonLd from "@/components/JsonLd";
import ShareButton from "@/components/times/ShareButton";
import {
  getPublishedArticles,
  getPublishedArticleBySlug,
  getWriterBySlug,
  getApprovedCommentsByArticleSlug,
  getActiveSponsor,
  getSiteSettings,
} from "@/lib/payload-articles";
import { articleJsonLd, buildArticleMetadata } from "@/lib/seo";

export const revalidate = 60;
export const dynamicParams = true;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const all = await getPublishedArticles();
  return all.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) return { title: "Article Not Found | The Shilingi Times" };
  return buildArticleMetadata(article);
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);

  if (!article) notFound();

  const [
    fetchedWriter,
    allArticles,
    approvedComments,
    inArticleSponsor,
    sponsoredSlot,
    siteSettings,
  ] = await Promise.all([
    getWriterBySlug(article.writerId || article.author.toLowerCase()),
    getPublishedArticles(),
    getApprovedCommentsByArticleSlug(article.slug),
    getActiveSponsor("in-article"),
    getActiveSponsor("sponsored"),
    getSiteSettings(),
  ]);

  const writer = fetchedWriter || {
    id: "finesse",
    slug: "finesse",
    name: article.author,
    role: "Contributor",
    bio: "Contributor at The Shilingi Times covering personal finance, technology, and markets.",
    articleCount: 0,
  };

  const related = allArticles.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <>
      <ReadingProgressBar />
      <JsonLd data={articleJsonLd(article)} />
      <article className="pb-16">
        <div className="border-b border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-6 sm:py-8">
          <div className="mx-auto max-w-[68ch]">
            <Link
              href="/times"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)] hover:underline"
            >
              ← Back to Top Stories
            </Link>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-sm bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--accent)]">
                {article.category}
              </span>
              {article.isPremium && (
                <span className="rounded-sm bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  Insider
                </span>
              )}
            </div>

            <h1 className="times-headline mt-3 text-2xl font-bold leading-tight text-[var(--ink-primary)] sm:text-4xl">
              {article.title}
            </h1>

            <p className="mt-3 font-serif text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {article.description}
            </p>

            <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Link
                  href={`/times/writers/${writer.id}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--accent)] text-sm font-bold text-white"
                >
                  {writer.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={writer.avatarUrl}
                      alt={writer.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    writer.name.charAt(0)
                  )}
                </Link>
                <div>
                  <Link
                    href={`/times/writers/${writer.id}`}
                    className="text-sm font-bold text-[var(--ink-primary)] hover:text-[var(--accent)]"
                  >
                    {writer.name}
                  </Link>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {writer.role} · {article.date} · {article.readTimeMinutes} min read
                  </p>
                </div>
              </div>

              <ShareButton title={article.title} />
            </div>
          </div>
        </div>

        {article.coverImage && (
          <div className="mx-auto max-w-4xl px-4 pt-6">
            <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.coverImage}
                alt={article.title}
                className="max-h-[440px] w-full object-cover"
              />
            </div>
          </div>
        )}

        <div className="mx-auto max-w-[68ch] px-4 pt-6">
          <ArticleReaderShell
            articleSlug={article.slug}
            content={article.content}
            initialLikes={article.likesCount ?? 0}
            initialComments={approvedComments}
            inArticleSponsor={inArticleSponsor}
            siteSettings={siteSettings}
          />

          <AdPlacement type="sponsored" sponsor={sponsoredSlot} />
          <AppConversionCard />

          {/* Writer attribution stays cleanly on the article page */}
          <div className="mt-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--accent)] text-base font-bold text-white">
                {writer.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={writer.avatarUrl}
                    alt={writer.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  writer.name.charAt(0)
                )}
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                  About the Author
                </span>
                <h3 className="times-headline text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                  {writer.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {writer.bio}
                </p>
                <Link
                  href={`/times/writers/${writer.id}`}
                  className="mt-2 inline-block text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  More from {writer.name} →
                </Link>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-10 space-y-3">
              <h3 className="border-b border-[var(--border-subtle)] pb-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                Read Next
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/times/${rel.slug}`}
                    className="group block rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 transition hover:border-[var(--accent)]/50"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      {rel.category}
                    </p>
                    <h4 className="times-headline mt-1 line-clamp-2 text-base font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)]">
                      {rel.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
                      {rel.date} · {rel.readTimeMinutes} min read
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
