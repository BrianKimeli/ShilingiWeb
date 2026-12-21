"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, Loader2 } from "lucide-react";
import { articles as fallbackArticles, type Article } from "@/lib/articles";

type SearchModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type PayloadSearchDoc = {
  id: string | number;
  slug: string;
  title: string;
  description: string;
  category: Article["category"];
  authorName?: string;
  writer?: { name?: string; slug?: string } | string | number;
  readTimeMinutes?: number;
};

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !isOpen)) {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!isOpen || !trimmed) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          "where[or][0][title][like]": trimmed,
          "where[or][1][description][like]": trimmed,
          limit: "10",
          depth: "1",
        });
        const res = await fetch(`/api/articles?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Search API unavailable");
        const data = (await res.json()) as { docs?: PayloadSearchDoc[] };
        if (Array.isArray(data.docs)) {
          const mapped: Article[] = data.docs.map((doc) => ({
            id: String(doc.id),
            slug: doc.slug,
            title: doc.title,
            description: doc.description,
            content: "",
            author:
              (typeof doc.writer === "object" && doc.writer?.name) ||
              doc.authorName ||
              "The Shilingi Times",
            writerId:
              (typeof doc.writer === "object" && doc.writer?.slug) || "finesse",
            date: "",
            category: doc.category || "Money",
            readTimeMinutes: doc.readTimeMinutes || 4,
          }));
          setResults(mapped);
          return;
        }
        throw new Error("Malformed response");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        const lower = trimmed.toLowerCase();
        setResults(
          fallbackArticles.filter(
            (a) =>
              a.title.toLowerCase().includes(lower) ||
              a.description.toLowerCase().includes(lower) ||
              a.author.toLowerCase().includes(lower) ||
              a.category.toLowerCase().includes(lower)
          )
        );
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, isOpen]);

  if (!isOpen) return null;

  const trimmedQuery = query.trim();
  const visibleResults = trimmedQuery ? results : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-16 backdrop-blur-xs sm:pt-24">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-2xl">
        <div className="flex items-center border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="mr-3 h-5 w-5 shrink-0 text-[var(--ink-muted)]" />
          <input
            type="text"
            autoFocus
            placeholder="Search stories, topics, or categories..."
            value={query}
            onChange={(e) => {
              const next = e.target.value;
              setQuery(next);
              if (!next.trim()) {
                setResults([]);
                setLoading(false);
              }
            }}
            className="w-full bg-transparent text-sm font-medium text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-hidden sm:text-base"
          />
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin text-[var(--accent)]" />}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-[var(--ink-muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4">
          {trimmedQuery === "" ? (
            <div className="py-8 text-center text-xs text-[var(--ink-muted)]">
              Type a keyword above or press{" "}
              <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>{" "}
              to close.
            </div>
          ) : loading && visibleResults.length === 0 ? (
            <div className="py-8 text-center text-xs text-[var(--ink-muted)]">
              Searching stories...
            </div>
          ) : visibleResults.length > 0 ? (
            <div className="space-y-1.5">
              <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {visibleResults.length} matching stories
              </p>
              {visibleResults.map((article) => (
                <Link
                  key={article.slug}
                  href={`/times/${article.slug}`}
                  onClick={onClose}
                  className="group flex items-start justify-between gap-3 rounded-xl p-3 transition hover:bg-[var(--surface-subtle)]"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      {article.category}
                    </span>
                    <h4 className="times-headline line-clamp-1 text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)]">
                      {article.title}
                    </h4>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-secondary)]">
                      {article.description}
                    </p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)]" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-[var(--ink-muted)]">
              No stories found for &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
