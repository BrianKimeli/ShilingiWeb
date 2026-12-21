"use client";

import React, { useState } from "react";
import { Heart, HeartHandshake, MessageSquare, Send, CheckCircle2, Loader2 } from "lucide-react";
import {
  hasPlatformSupportOptions,
  type PlatformSupportSettings,
  type PublicComment,
} from "@/lib/types";
import { SupportPlatformModal } from "@/components/times/MonetizationModals";

type Props = {
  articleSlug: string;
  initialLikes?: number;
  initialComments?: PublicComment[];
  siteSettings: PlatformSupportSettings;
  fontSize?: "normal" | "large";
  onFontSizeChange?: (size: "normal" | "large") => void;
};

function formatCommentDate(raw: string): string {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function ArticleClientActions({
  articleSlug,
  initialLikes = 0,
  initialComments = [],
  siteSettings,
  fontSize = "normal",
  onFontSizeChange,
}: Props) {
  const storageKey = `shilingi_liked_${articleSlug}`;
  const [likes, setLikes] = useState(initialLikes);
  const [hasLiked, setHasLiked] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem(storageKey) === "1";
    } catch {
      return false;
    }
  });
  const [likeBusy, setLikeBusy] = useState(false);
  const [supportModalOpen, setSupportModalOpen] = useState(false);

  const [comments, setComments] = useState<PublicComment[]>(initialComments);
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [body, setBody] = useState("");
  const [website, setWebsite] = useState("");
  const [commentBusy, setCommentBusy] = useState(false);
  const [commentMessage, setCommentMessage] = useState<string | null>(null);
  const [commentError, setCommentError] = useState<string | null>(null);

  const showSupport = hasPlatformSupportOptions(siteSettings);

  const handleLike = async () => {
    if (hasLiked || likeBusy) return;
    setLikeBusy(true);
    try {
      const res = await fetch(`/api/articles/${encodeURIComponent(articleSlug)}/like`, {
        method: "POST",
      });
      if (res.ok) {
        const data = await res.json();
        setLikes(typeof data.likesCount === "number" ? data.likesCount : likes + 1);
        setHasLiked(true);
        try {
          window.localStorage.setItem(storageKey, "1");
        } catch {
          // ignore
        }
      }
    } finally {
      setLikeBusy(false);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !body.trim()) return;

    setCommentBusy(true);
    setCommentError(null);
    setCommentMessage(null);

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: articleSlug,
          authorName: authorName.trim(),
          authorEmail: authorEmail.trim(),
          body: body.trim(),
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCommentError(data?.error || "Could not submit your comment. Please try again.");
        return;
      }
      if (data?.comment) {
        setComments((prev) => [data.comment as PublicComment, ...prev]);
      }
      setCommentMessage(data?.message || "Comment posted.");
      setAuthorName("");
      setAuthorEmail("");
      setBody("");
    } catch {
      setCommentError("Network error while submitting comment. Please try again.");
    } finally {
      setCommentBusy(false);
    }
  };

  return (
    <div className="my-8 border-t border-b border-[var(--border-subtle)] py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleLike}
            disabled={hasLiked || likeBusy}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              hasLiked
                ? "border-rose-400/50 bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-300"
                : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <Heart className={`h-4 w-4 ${hasLiked ? "fill-current" : ""}`} />
            <span>{likes} Helpful</span>
          </button>

          {onFontSizeChange && (
            <div
              className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-0.5 text-xs font-semibold text-[var(--ink-secondary)]"
              aria-label="Reading text size"
            >
              <button
                type="button"
                onClick={() => onFontSizeChange("normal")}
                className={`rounded-md px-2.5 py-1 transition ${
                  fontSize === "normal"
                    ? "bg-[var(--surface-subtle)] font-bold text-[var(--ink-primary)]"
                    : "hover:text-[var(--ink-primary)]"
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => onFontSizeChange("large")}
                className={`rounded-md px-2.5 py-1 transition ${
                  fontSize === "large"
                    ? "bg-[var(--surface-subtle)] font-bold text-[var(--ink-primary)]"
                    : "hover:text-[var(--ink-primary)]"
                }`}
              >
                A+
              </button>
            </div>
          )}
        </div>

        {showSupport && (
          <button
            type="button"
            onClick={() => setSupportModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-white sm:text-sm"
          >
            <HeartHandshake className="h-4 w-4" />
            <span>Support The Shilingi Times</span>
          </button>
        )}
      </div>

      {/* Reader Discussion */}
      <div className="mt-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
          <MessageSquare className="h-4 w-4 text-[var(--accent)]" />
          <span>Reader Discussion ({comments.length})</span>
        </div>

        <form onSubmit={handleCommentSubmit} className="mt-3.5 space-y-2.5">
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
          />

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              placeholder="Your name *"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              disabled={commentBusy}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-hidden focus:border-[var(--accent)]"
            />
            <input
              type="email"
              placeholder="Email (optional, kept private)"
              value={authorEmail}
              onChange={(e) => setAuthorEmail(e.target.value)}
              disabled={commentBusy}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-hidden focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <textarea
              required
              minLength={5}
              maxLength={1500}
              rows={2}
              placeholder="Add your thoughts on this story..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              disabled={commentBusy}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] outline-hidden focus:border-[var(--accent)]"
            />
            <button
              type="submit"
              disabled={commentBusy}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {commentBusy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Post</span>
                </>
              )}
            </button>
          </div>

          {commentMessage && (
            <div className="flex items-center gap-2 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <span>{commentMessage}</span>
            </div>
          )}
          {commentError && (
            <p className="text-xs font-medium text-rose-500">{commentError}</p>
          )}
        </form>

        <div className="mt-4 space-y-2.5">
          {comments.length > 0 ? (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 text-sm text-[var(--ink-secondary)]"
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="font-bold text-[var(--ink-primary)]">
                    {comment.authorName}
                  </span>
                  <span className="text-xs text-[var(--ink-muted)]">
                    {formatCommentDate(comment.createdAt)}
                  </span>
                </div>
                <p className="whitespace-pre-wrap leading-relaxed">{comment.body}</p>
              </div>
            ))
          ) : (
            <p className="py-2 text-xs text-[var(--ink-muted)]">
              No comments yet. Be the first to share your thoughts below.
            </p>
          )}
        </div>
      </div>

      {showSupport && (
        <SupportPlatformModal
          settings={siteSettings}
          isOpen={supportModalOpen}
          onClose={() => setSupportModalOpen(false)}
        />
      )}
    </div>
  );
}
