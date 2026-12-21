"use client";

import React, { useState } from "react";
import { ArticleRow, SectionDivider } from "@/components/times/ArticleCard";
import type { Article, ArticleCategory } from "@/lib/articles";

type Props = {
  articles: Article[];
  categories: ArticleCategory[];
};

export default function TimesFeedClient({ articles, categories }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section className="mt-8">
      <SectionDivider label="Latest Stories" />

      <div className="scrollbar-none mb-5 flex items-center gap-1.5 overflow-x-auto py-1">
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          aria-pressed={selectedCategory === "All"}
          className={`whitespace-nowrap rounded-full border px-3.5 py-1 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
            selectedCategory === "All"
              ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_0_14px_var(--accent-glow)]"
              : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:border-[var(--accent)]/60 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] hover:shadow-[0_0_10px_var(--accent-glow)] active:border-[var(--accent)] active:bg-[var(--accent-soft)] active:text-[var(--accent)] active:shadow-[0_0_12px_var(--accent-glow)]"
          }`}
        >
          All ({articles.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            aria-pressed={selectedCategory === cat}
            className={`whitespace-nowrap rounded-full border px-3.5 py-1 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
              selectedCategory === cat
                ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_0_14px_var(--accent-glow)]"
                : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:border-[var(--accent)]/60 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] hover:shadow-[0_0_10px_var(--accent-glow)] active:border-[var(--accent)] active:bg-[var(--accent-soft)] active:text-[var(--accent)] active:shadow-[0_0_12px_var(--accent-glow)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredArticles.map((article) => (
            <ArticleRow key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] py-10 text-center text-sm text-[var(--ink-muted)]">
          No stories in this topic yet. Check back soon.
        </p>
      )}
    </section>
  );
}
