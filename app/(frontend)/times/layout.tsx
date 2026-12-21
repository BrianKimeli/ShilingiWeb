import type { Metadata } from "next";
import Script from "next/script";
import TimesHeader from "@/components/TimesHeader";
import TimesFooter from "@/components/TimesFooter";
import { timesHomeMetadata } from "@/lib/seo";

export const metadata: Metadata = timesHomeMetadata;

export default function TimesLayout({ children }: { children: React.ReactNode }) {
  const adClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--ink-primary)]">
      {adClientId && (
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adClientId)}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}
      <TimesHeader />
      {children}
      <TimesFooter />
    </div>
  );
}
