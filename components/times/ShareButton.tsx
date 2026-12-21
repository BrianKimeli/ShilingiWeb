"use client";

import React, { useState } from "react";
import { Share2, Check, Copy, MessageCircle, Twitter, Linkedin } from "lucide-react";

type ShareProps = {
  title: string;
};

export default function ShareButton({ title }: ShareProps) {
  const [copied, setCopied] = useState(false);

  const getUrl = () => (typeof window !== "undefined" ? window.location.href : "");

  const handleCopy = async () => {
    const url = getUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const handleNativeShare = async () => {
    const url = getUrl();
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // user cancelled
      }
    } else {
      handleCopy();
    }
  };

  const shareToWhatsApp = () => {
    const url = getUrl();
    const text = encodeURIComponent(`${title} - Read on The Shilingi Times: ${url}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const shareToTwitter = () => {
    const url = getUrl();
    const text = encodeURIComponent(`${title} via @shilingiapp`);
    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const shareToLinkedIn = () => {
    const url = getUrl();
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const baseBtn =
    "inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]";

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={shareToWhatsApp}
        className={baseBtn}
        title="Share on WhatsApp"
      >
        <MessageCircle className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>

      <button
        type="button"
        onClick={shareToTwitter}
        className={baseBtn}
        title="Share on X"
      >
        <Twitter className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">X</span>
      </button>

      <button
        type="button"
        onClick={shareToLinkedIn}
        className={baseBtn}
        title="Share on LinkedIn"
      >
        <Linkedin className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">LinkedIn</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className={`${baseBtn} ${
          copied ? "border-[var(--accent)] text-[var(--accent)]" : ""
        }`}
        title="Copy article link"
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-1.5 text-[var(--ink-secondary)] sm:hidden"
        aria-label="More share options"
      >
        <Share2 className="h-4 w-4" />
      </button>
    </div>
  );
}
