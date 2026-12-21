"use client";

import React, { ReactNode } from "react";
import { Info, Lightbulb, AlertTriangle, Quote } from "lucide-react";

function isSafeUrl(url: string): boolean {
  return url.startsWith("https://") || url.startsWith("http://") || url.startsWith("/");
}

function parseInlineMarkdown(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const regex = /(\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      const label = match[2];
      const href = match[3].trim();
      if (isSafeUrl(href)) {
        const external = href.startsWith("http");
        parts.push(
          <a
            key={key++}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-2 transition hover:decoration-[var(--accent)]"
          >
            {label}
          </a>
        );
      } else {
        parts.push(label);
      }
    } else if (match[4]) {
      parts.push(
        <code
          key={key++}
          className="rounded bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[0.86em] text-[var(--ink-primary)]"
        >
          {match[4]}
        </code>
      );
    } else if (match[5]) {
      parts.push(
        <strong key={key++} className="font-semibold text-[var(--ink-primary)]">
          {match[5]}
        </strong>
      );
    } else if (match[6]) {
      parts.push(
        <em key={key++} className="italic">
          {match[6]}
        </em>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length ? parts : [text];
}

function splitTableRow(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

type Props = {
  content: string;
  fontSize?: "normal" | "large";
  className?: string;
};

export default function RichArticleRenderer({
  content,
  fontSize = "normal",
  className = "",
}: Props) {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let unorderedItems: string[] = [];
  let orderedItems: string[] = [];
  let tableLines: string[] = [];
  let currentCalloutType: "NOTE" | "TIP" | "WARNING" | null = null;
  let calloutLines: string[] = [];
  let key = 0;

  const textSizeClass =
    fontSize === "large"
      ? "text-[1.08rem] sm:text-[1.18rem] leading-[1.9]"
      : "text-[1rem] sm:text-[1.08rem] leading-[1.85]";

  const flushUnorderedList = () => {
    if (unorderedItems.length === 0) return;
    blocks.push(
      <ul
        key={key++}
        className={`my-5 list-disc space-y-2 pl-6 font-serif text-[var(--ink-primary)]/90 ${textSizeClass}`}
      >
        {unorderedItems.map((item, i) => (
          <li key={i}>{parseInlineMarkdown(item)}</li>
        ))}
      </ul>
    );
    unorderedItems = [];
  };

  const flushOrderedList = () => {
    if (orderedItems.length === 0) return;
    blocks.push(
      <ol
        key={key++}
        className={`my-5 list-decimal space-y-2 pl-6 font-serif text-[var(--ink-primary)]/90 ${textSizeClass}`}
      >
        {orderedItems.map((item, i) => (
          <li key={i}>{parseInlineMarkdown(item)}</li>
        ))}
      </ol>
    );
    orderedItems = [];
  };

  const flushTable = () => {
    if (tableLines.length < 2) {
      for (const raw of tableLines) {
        blocks.push(
          <p
            key={key++}
            className={`mt-4 font-serif text-[var(--ink-primary)]/90 ${textSizeClass}`}
          >
            {parseInlineMarkdown(raw)}
          </p>
        );
      }
      tableLines = [];
      return;
    }

    const headerCells = splitTableRow(tableLines[0]);
    const hasSeparator = /^[\s|:-]+$/.test(tableLines[1]);
    const bodyRows = (hasSeparator ? tableLines.slice(2) : tableLines.slice(1)).map(splitTableRow);

    blocks.push(
      <div
        key={key++}
        className="my-7 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]"
      >
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)]">
            <tr>
              {headerCells.map((cell, i) => (
                <th key={i} className="px-4 py-2.5 font-bold text-[var(--ink-primary)]">
                  {parseInlineMarkdown(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {bodyRows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-4 py-2.5 text-[var(--ink-secondary)]">
                    {parseInlineMarkdown(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableLines = [];
  };

  const flushCallout = () => {
    if (!currentCalloutType || calloutLines.length === 0) return;

    let icon = <Info className="h-4.5 w-4.5 shrink-0 text-[var(--accent)]" />;
    let bgClass =
      "bg-[var(--accent-soft)] border-[var(--accent)]/25 text-[var(--ink-primary)]";

    if (currentCalloutType === "TIP") {
      icon = <Lightbulb className="h-4.5 w-4.5 shrink-0 text-amber-600 dark:text-amber-400" />;
      bgClass =
        "bg-amber-50/70 border-amber-500/25 text-amber-950 dark:bg-amber-950/25 dark:text-amber-100";
    } else if (currentCalloutType === "WARNING") {
      icon = <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-rose-600 dark:text-rose-400" />;
      bgClass =
        "bg-rose-50/70 border-rose-500/25 text-rose-950 dark:bg-rose-950/25 dark:text-rose-100";
    }

    blocks.push(
      <div
        key={key++}
        className={`my-7 flex gap-3 rounded-xl border p-4 text-sm leading-relaxed sm:p-5 sm:text-[15px] ${bgClass}`}
      >
        <div className="pt-0.5">{icon}</div>
        <div className="space-y-1.5">
          {calloutLines.map((line, idx) => (
            <p key={idx}>{parseInlineMarkdown(line)}</p>
          ))}
        </div>
      </div>
    );

    currentCalloutType = null;
    calloutLines = [];
  };

  const flushAll = () => {
    flushUnorderedList();
    flushOrderedList();
    flushTable();
    flushCallout();
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      flushUnorderedList();
      flushOrderedList();
      flushCallout();
      tableLines.push(trimmed);
      continue;
    } else if (tableLines.length > 0) {
      flushTable();
    }

    if (trimmed.startsWith("> [!NOTE]")) {
      flushAll();
      currentCalloutType = "NOTE";
      const rest = trimmed.replace("> [!NOTE]", "").trim();
      if (rest) calloutLines.push(rest);
      continue;
    }
    if (trimmed.startsWith("> [!TIP]")) {
      flushAll();
      currentCalloutType = "TIP";
      const rest = trimmed.replace("> [!TIP]", "").trim();
      if (rest) calloutLines.push(rest);
      continue;
    }
    if (trimmed.startsWith("> [!WARNING]")) {
      flushAll();
      currentCalloutType = "WARNING";
      const rest = trimmed.replace("> [!WARNING]", "").trim();
      if (rest) calloutLines.push(rest);
      continue;
    }

    if (currentCalloutType && trimmed.startsWith(">")) {
      calloutLines.push(trimmed.replace(/^>\s?/, ""));
      continue;
    } else if (currentCalloutType) {
      flushCallout();
    }

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch && isSafeUrl(imgMatch[2].trim())) {
      flushAll();
      const alt = imgMatch[1].trim();
      const src = imgMatch[2].trim();
      blocks.push(
        <figure
          key={key++}
          className="my-7 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="h-auto w-full object-cover" />
          {alt && (
            <figcaption className="border-t border-[var(--border-subtle)] px-4 py-2 text-xs italic text-[var(--ink-muted)]">
              {alt}
            </figcaption>
          )}
        </figure>
      );
      continue;
    }

    if (trimmed === "---" || trimmed === "***") {
      flushAll();
      blocks.push(<hr key={key++} className="my-8 border-[var(--border-subtle)]" />);
      continue;
    }

    if (trimmed.startsWith(">")) {
      flushUnorderedList();
      flushOrderedList();
      const quoteText = trimmed.replace(/^>\s?/, "");
      blocks.push(
        <blockquote
          key={key++}
          className="my-7 flex gap-3 rounded-r-lg border-l-3 border-[var(--accent)] bg-[var(--surface-subtle)] py-3 pl-4 pr-5 font-serif italic text-[var(--ink-primary)]/90"
        >
          <Quote className="h-5 w-5 shrink-0 text-[var(--accent)]/50" />
          <div className={textSizeClass}>{parseInlineMarkdown(quoteText)}</div>
        </blockquote>
      );
      continue;
    }

    if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
      flushOrderedList();
      unorderedItems.push(trimmed.slice(2));
      continue;
    }

    const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (orderedMatch) {
      flushUnorderedList();
      orderedItems.push(orderedMatch[1]);
      continue;
    }

    flushUnorderedList();
    flushOrderedList();

    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3
          key={key++}
          className="times-headline mt-8 mb-2.5 text-lg font-bold tracking-tight text-[var(--ink-primary)] sm:text-xl"
        >
          {parseInlineMarkdown(trimmed.slice(4))}
        </h3>
      );
    } else if (trimmed.startsWith("## ")) {
      blocks.push(
        <h2
          key={key++}
          className="times-headline mt-10 mb-3 border-b border-[var(--border-subtle)] pb-2 text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl"
        >
          {parseInlineMarkdown(trimmed.slice(3))}
        </h2>
      );
    } else if (trimmed.startsWith("# ")) {
      blocks.push(
        <h1
          key={key++}
          className="times-headline mt-10 mb-3 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
        >
          {parseInlineMarkdown(trimmed.slice(2))}
        </h1>
      );
    } else if (trimmed === "") {
      continue;
    } else {
      blocks.push(
        <p
          key={key++}
          className={`mt-4 font-serif text-[var(--ink-primary)]/90 ${textSizeClass}`}
        >
          {parseInlineMarkdown(line)}
        </p>
      );
    }
  }

  flushAll();

  return <div className={`space-y-1.5 ${className}`}>{blocks}</div>;
}
