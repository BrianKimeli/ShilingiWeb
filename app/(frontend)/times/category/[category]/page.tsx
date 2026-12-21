import Link from "next/link";
import { notFound } from "next/navigation";
import { categoriesList } from "@/lib/articles";
import { getPublishedArticlesByCategory } from "@/lib/payload-articles";
import { ArticleRow } from "@/components/times/ArticleCard";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ category: string }>;
};

export async function generateStaticParams() {
  return categoriesList.map((cat) => ({
    category: cat.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: catParam } = await params;
  const categoryName = categoriesList.find(
    (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-") === catParam
  );
  if (!categoryName) return { title: "Category Not Found | The Shilingi Times" };
  return {
    title: `${categoryName} | The Shilingi Times`,
    description: `Read all stories and practical guides in ${categoryName} on The Shilingi Times.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: catParam } = await params;
  const categoryName = categoriesList.find(
    (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-") === catParam
  );

  if (!categoryName) notFound();

  const categoryArticles = await getPublishedArticlesByCategory(categoryName);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link
        href="/times"
        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Top Stories
      </Link>

      <div className="mt-4 border-b border-[var(--border-subtle)] pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
          Beat Archive
        </span>
        <h1 className="times-headline mt-1 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          {categoryName}
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          All published stories and practical guides under {categoryName}.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {categoryArticles.length > 0 ? (
          categoryArticles.map((art) => <ArticleRow key={art.slug} article={art} />)
        ) : (
          <p className="col-span-full py-12 text-center text-sm text-[var(--ink-muted)]">
            No articles published in this beat yet. Check back soon.
          </p>
        )}
      </div>
    </main>
  );
}
