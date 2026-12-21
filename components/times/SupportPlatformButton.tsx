"use client";

import React, { useState } from "react";
import { HeartHandshake } from "lucide-react";
import type { PlatformSupportSettings } from "@/lib/types";
import { SupportPlatformModal } from "./MonetizationModals";

type Props = {
  settings: PlatformSupportSettings;
  label?: string;
  variant?: "link" | "button";
};

export default function SupportPlatformButton({
  settings,
  label = "Support The Shilingi Times",
  variant = "link",
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === "button" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:text-sm"
        >
          <HeartHandshake className="h-4 w-4 text-[var(--accent)]" />
          <span>{label}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="font-semibold text-[var(--accent)] hover:underline"
        >
          {label}
        </button>
      )}

      <SupportPlatformModal
        settings={settings}
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
