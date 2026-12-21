"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Rss } from "lucide-react";
import { APP_NAME, APP_URL, SITE_TAGLINE } from "@/lib/site";
import { categoriesList } from "@/lib/articles";
import SearchModal from "./times/SearchModal";
import ThemeToggle from "./ThemeToggle";

export default function TimesHeader() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const isTopStories = pathname === "/times" || pathname === "/";
  const isCategoryActive = (cat: string) => {
    const slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return (
      pathname === `/times/category/${slug}` || pathname === `/category/${slug}`
    );
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 140 && currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--surface)]/95 backdrop-blur-md transition-transform duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"
          }`}
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Compact utility row */}
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] py-1.5 text-[11px] text-[var(--ink-secondary)] sm:text-xs">
            <div className="flex min-w-0 items-center gap-2">
              <time dateTime={new Date().toISOString().split("T")[0]} className="truncate">
                {today}
              </time>
              <span className="hidden text-[var(--border-subtle)] sm:inline" aria-hidden="true">
                |
              </span>
              <span className="hidden font-semibold text-[var(--accent)] sm:inline">
                Daily Edition
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search articles"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden rounded border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-1 py-0.5 font-mono text-[10px] text-[var(--ink-muted)] sm:inline">
                  ⌘K
                </kbd>
              </button>

              <ThemeToggle />

              <Link
                href="/feed.xml"
                target="_blank"
                aria-label="RSS Feed"
                title="RSS Feed"
                className="hidden h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
              >
                <Rss className="h-3.5 w-3.5" />
              </Link>

              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center rounded-lg bg-[var(--accent)] px-3 text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)]"
              >
                {APP_NAME}
              </a>
            </div>
          </div>

          {/* Refined compact masthead */}
          <div className="py-2.5 text-center sm:py-3.5">
            <Link href="/times" className="group inline-block active:scale-[0.99] transition-transform">
              <span className="times-masthead text-2xl font-extrabold italic tracking-tight text-[var(--ink-primary)] transition-all duration-200 group-hover:text-[var(--accent)] group-hover:[text-shadow:0_0_18px_var(--accent-glow)] group-active:text-[var(--accent)] group-active:[text-shadow:0_0_18px_var(--accent-glow)] sm:text-4xl">
                The Shilingi Times
              </span>
              <div className="mx-auto mt-2 h-0.5 w-28 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent shadow-[0_0_10px_var(--accent)] transition-all duration-300 group-hover:w-36 group-hover:shadow-[0_0_14px_var(--accent)] group-active:w-36 group-active:shadow-[0_0_14px_var(--accent)]" />
            </Link>
            <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-[11px]">
              {SITE_TAGLINE}
            </p>
          </div>

          {/* Scrollable compact beat navigation */}
          <nav
            aria-label="Editorial Beats"
            className="scrollbar-none flex items-center gap-1 overflow-x-auto border-t border-[var(--border-subtle)] py-1.5 sm:justify-center sm:gap-1.5"
          >
            <Link
              href="/times"
              aria-current={isTopStories ? "page" : undefined}
              className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs transition-all duration-200 active:scale-[0.97] sm:text-[13px] ${
                isTopStories
                  ? "bg-[var(--accent)] font-semibold text-white shadow-[0_0_12px_var(--accent-glow)]"
                  : "font-medium text-[var(--ink-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] hover:shadow-[0_0_10px_var(--accent-glow)] active:bg-[var(--accent-soft)] active:text-[var(--accent)] active:shadow-[0_0_12px_var(--accent-glow)]"
              }`}
            >
              Top Stories
            </Link>
            {categoriesList.map((cat) => {
              const active = isCategoryActive(cat);
              return (
                <Link
                  key={cat}
                  href={`/times/category/${encodeURIComponent(cat.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}`}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs transition-all duration-200 active:scale-[0.97] sm:text-[13px] ${
                    active
                      ? "bg-[var(--accent)] font-semibold text-white shadow-[0_0_12px_var(--accent-glow)]"
                      : "font-medium text-[var(--ink-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] hover:shadow-[0_0_10px_var(--accent-glow)] active:bg-[var(--accent-soft)] active:text-[var(--accent)] active:shadow-[0_0_12px_var(--accent-glow)]"
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
