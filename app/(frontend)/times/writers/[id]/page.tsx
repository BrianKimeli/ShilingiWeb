import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleRow } from "@/components/times/ArticleCard";
import {
  getAllWriters,
  getPublishedArticlesByWriter,
  getWriterBySlug,
} from "@/lib/payload-articles";
import { Twitter, Linkedin, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const revalidate = 60;
export const dynamicParams = true;

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const writers = await getAllWriters();
  return writers.map((w) => ({ id: w.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const writer = await getWriterBySlug(id);
  if (!writer) return { title: "Writer Not Found | The Shilingi Times" };
  return {
    title: `${writer.name} | The Shilingi Times`,
    description: writer.bio,
  };
}

export default async function WriterProfilePage({ params }: PageProps) {
  const { id } = await params;
  const writer = await getWriterBySlug(id);
  if (!writer) notFound();

  const authorArticles = await getPublishedArticlesByWriter(writer.id);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link
        href="/times"
        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Top Stories
      </Link>

      <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 sm:p-7">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--accent)] text-2xl font-bold text-white">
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

          <div className="flex-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              Columnist
            </span>
            <h1 className="times-headline mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
              {writer.name}
            </h1>
            <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
              {writer.role}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {writer.bio}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold sm:justify-start">
              {writer.twitter && (
                <a
                  href={writer.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--accent)]"
                >
                  <Twitter className="h-4 w-4" /> X / Twitter
                </a>
              )}
              {writer.linkedin && (
                <a
                  href={writer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="border-b border-[var(--border-subtle)] pb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
          Stories by {writer.name} ({authorArticles.length})
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {authorArticles.length > 0 ? (
            authorArticles.map((art) => <ArticleRow key={art.slug} article={art} />)
          ) : (
            <p className="col-span-full py-8 text-center text-sm text-[var(--ink-muted)]">
              No stories published by this author yet.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
