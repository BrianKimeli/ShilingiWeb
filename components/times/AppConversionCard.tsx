import React from "react";
import ShilingiLogo from "../ShilingiLogo";
import GooglePlayButton from "../GooglePlayButton";

export default function AppConversionCard() {
  return (
    <div className="my-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 sm:p-6">
      <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:items-center sm:text-left">
        <div className="flex flex-col items-center gap-3.5 sm:flex-row sm:items-center">
          <div className="shrink-0 rounded-xl bg-[var(--accent)] p-2.5">
            <ShilingiLogo size={36} priority framed />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              Shilingi App
            </span>
            <h3 className="times-headline mt-0.5 text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
              Track Your M-Pesa and Chama Cashflow
            </h3>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              See where your money goes across Paybills, Tills, and savings circles without spreadsheets.
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <GooglePlayButton variant="dark" className="!px-4 !py-2.5" />
        </div>
      </div>
    </div>
  );
}
