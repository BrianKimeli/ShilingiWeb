"use client";

import React, { useEffect, useState } from "react";

type DraftResult = {
  articleId: string | null;
  slug: string;
  title: string;
  editorialScore: number;
  revisionCount: number;
  editorFeedback: string;
  adminUrl: string | null;
};

type AIStatus = {
  configured: boolean;
  provider: string | null;
  model: string | null;
};

const CATEGORIES = ["Tech", "Business", "Markets", "Wealth", "Policy", "Money"] as const;

export default function AIDraftWidget() {
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Markets");
  const [angle, setAngle] = useState("");
  const [writerSlug, setWriterSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DraftResult | null>(null);
  const [status, setStatus] = useState<AIStatus | null>(null);

  useEffect(() => {
    fetch("/api/ai/status", { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setStatus(data as AIStatus);
      })
      .catch(() => null);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/ai/draft", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.trim(),
          category,
          angle: angle.trim() || undefined,
          writerSlug: writerSlug.trim() || undefined,
          saveToPayload: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Failed to generate draft. Check your AI API key in .env.local.");
        return;
      }

      setResult({
        articleId: data.articleId ?? null,
        slug: data.slug ?? "",
        title: data.title ?? topic.trim(),
        editorialScore: Number(data.editorialScore) || 0,
        revisionCount: Number(data.revisionCount) || 1,
        editorFeedback: data.editorFeedback ?? "",
        adminUrl: data.adminUrl ?? null,
      });
      setTopic("");
      setAngle("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error while generating draft.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      style={{
        border: "1px solid var(--theme-elevation-200)",
        borderRadius: "8px",
        padding: "18px 20px",
        marginBottom: "24px",
        background: "var(--theme-elevation-50)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "14px",
        }}
      >
        <div>
          <h3 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 700 }}>
            Draft with AI (Editorial Desk)
          </h3>
          <p style={{ margin: "4px 0 0", fontSize: "0.84rem", color: "var(--theme-elevation-600)" }}>
            Builds a brief, writes 900 to 1,200 words in plain human language with no em dashes, checks quality, and saves a draft for review.
          </p>
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
          {status && (
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                color: status.configured ? "#0f6e56" : "#b45309",
                border: status.configured
                  ? "1px solid rgba(15,110,86,0.35)"
                  : "1px solid rgba(180,83,9,0.35)",
                background: status.configured
                  ? "rgba(15,110,86,0.08)"
                  : "rgba(180,83,9,0.08)",
                padding: "4px 10px",
                borderRadius: "999px",
              }}
            >
              {status.configured
                ? `AI Ready: ${status.model}`
                : "Needs GEMINI_API_KEY in .env.local"}
            </span>
          )}
          <span
            style={{
              fontSize: "0.72rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: "var(--theme-elevation-700)",
              border: "1px solid var(--theme-elevation-250)",
              padding: "4px 10px",
              borderRadius: "999px",
            }}
          >
            Draft Only
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "12px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "12px",
          }}
        >
          <label style={{ display: "grid", gap: "4px", fontSize: "0.8rem", fontWeight: 600 }}>
            Topic *
            <input
              type="text"
              required
              minLength={5}
              placeholder="e.g. How Kenyan Treasury Bills compare to MMFs"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              disabled={loading}
              style={{
                padding: "9px 12px",
                borderRadius: "4px",
                border: "1px solid var(--theme-elevation-250)",
                background: "var(--theme-input-bg)",
                color: "var(--theme-text)",
                fontSize: "0.875rem",
              }}
            />
          </label>

          <label style={{ display: "grid", gap: "4px", fontSize: "0.8rem", fontWeight: 600 }}>
            Category
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as (typeof CATEGORIES)[number])}
              disabled={loading}
              style={{
                padding: "9px 12px",
                borderRadius: "4px",
                border: "1px solid var(--theme-elevation-250)",
                background: "var(--theme-input-bg)",
                color: "var(--theme-text)",
                fontSize: "0.875rem",
              }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "12px",
          }}
        >
          <label style={{ display: "grid", gap: "4px", fontSize: "0.8rem", fontWeight: 600 }}>
            Editorial Angle (optional)
            <input
              type="text"
              placeholder="e.g. Practical guide for first-time salaried savers"
              value={angle}
              onChange={(e) => setAngle(e.target.value)}
              disabled={loading}
              style={{
                padding: "9px 12px",
                borderRadius: "4px",
                border: "1px solid var(--theme-elevation-250)",
                background: "var(--theme-input-bg)",
                color: "var(--theme-text)",
                fontSize: "0.875rem",
              }}
            />
          </label>

          <label style={{ display: "grid", gap: "4px", fontSize: "0.8rem", fontWeight: 600 }}>
            Writer Slug (optional)
            <input
              type="text"
              placeholder="e.g. steve-sumbi, finesse, felix-omariba"
              value={writerSlug}
              onChange={(e) => setWriterSlug(e.target.value)}
              disabled={loading}
              style={{
                padding: "9px 12px",
                borderRadius: "4px",
                border: "1px solid var(--theme-elevation-250)",
                background: "var(--theme-input-bg)",
                color: "var(--theme-text)",
                fontSize: "0.875rem",
              }}
            />
          </label>
        </div>

        <div>
          <button
            type="submit"
            disabled={loading || topic.trim().length < 5}
            style={{
              padding: "9px 16px",
              borderRadius: "4px",
              border: "none",
              background: "#0f6e56",
              color: "#ffffff",
              fontWeight: 700,
              fontSize: "0.85rem",
              cursor: loading ? "wait" : "pointer",
              opacity: loading || topic.trim().length < 5 ? 0.65 : 1,
            }}
          >
            {loading ? "Drafting and reviewing..." : "Generate AI Draft"}
          </button>
        </div>
      </form>

      <details style={{ marginTop: "14px", fontSize: "0.8rem", color: "var(--theme-elevation-700)" }}>
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>
          Connect an external LangGraph or AI agent
        </summary>
        <div style={{ marginTop: "8px", lineHeight: 1.6 }}>
          <p style={{ margin: "0 0 6px" }}>
            1. Trigger the built-in pipeline via <code>POST /api/ai/draft</code> with header{" "}
            <code>Authorization: Bearer &lt;AI_DRAFT_SECRET&gt;</code>.
          </p>
          <p style={{ margin: "0 0 6px" }}>
            2. Or create a User with role <code>ai-agent</code>, enable its API Key, and send drafts directly to{" "}
            <code>POST /api/articles</code> with <code>Authorization: users API-Key &lt;KEY&gt;</code>.
            AI agents are locked to <code>draft</code> status automatically.
          </p>
          <p style={{ margin: 0 }}>
            Full payload examples live in <code>docs/AGENT_API.md</code>.
          </p>
        </div>
      </details>

      {error && (
        <div
          style={{
            marginTop: "14px",
            padding: "12px",
            borderRadius: "4px",
            border: "1px solid rgba(220, 38, 38, 0.35)",
            background: "rgba(220, 38, 38, 0.08)",
            color: "#b91c1c",
            fontSize: "0.85rem",
          }}
        >
          {error}
        </div>
      )}

      {result && (
        <div
          style={{
            marginTop: "16px",
            padding: "14px",
            borderRadius: "6px",
            border: "1px solid rgba(15, 110, 86, 0.35)",
            background: "rgba(15, 110, 86, 0.06)",
            fontSize: "0.85rem",
          }}
        >
          <div style={{ fontWeight: 700, marginBottom: "6px" }}>
            Draft Ready: {result.title}
          </div>
          <div style={{ marginBottom: "6px", color: "var(--theme-elevation-700)" }}>
            Editorial Score: <strong>{result.editorialScore}/10</strong> · Revisions:{" "}
            <strong>{result.revisionCount}</strong>
          </div>
          {result.editorFeedback && (
            <p style={{ margin: "6px 0 10px", lineHeight: 1.5 }}>{result.editorFeedback}</p>
          )}
          {result.adminUrl && (
            <a
              href={result.adminUrl}
              style={{
                display: "inline-block",
                padding: "7px 14px",
                borderRadius: "4px",
                background: "#0f6e56",
                color: "#ffffff",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Open Draft to Review and Publish
            </a>
          )}
        </div>
      )}
    </section>
  );
}
