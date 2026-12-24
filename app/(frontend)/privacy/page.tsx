import AppNavbar from "@/components/AppNavbar";
import SiteFooter from "@/components/SiteFooter";
import PrivacySection from "@/components/PrivacySection";
import { privacySections, websitePrivacySections } from "@/lib/privacy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Shilingi (the Android app) and The Shilingi Times (shilingi.net) handle your data.",
  alternates: { canonical: "/privacy" },
};

const LAST_UPDATED = "December 24, 2026";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <AppNavbar />
      <main className="mx-auto max-w-2xl space-y-8 px-5 pb-20 pt-32">
        <div className="space-y-3 border-b border-gray-200 pb-8">
          <h1 className="text-4xl font-bold text-[#003322]">Privacy Policy</h1>
          <p className="text-gray-600">Last updated: {LAST_UPDATED}</p>
          <p className="text-gray-700">
            This page has two parts: the policy for the{" "}
            <a href="#app" className="font-medium text-[#003322] underline">
              Shilingi Android app
            </a>{" "}
            and the policy for the{" "}
            <a href="#website" className="font-medium text-[#003322] underline">
              Shilingi Times website
            </a>
            .
          </p>
        </div>

        <div id="app" className="scroll-mt-28 space-y-10">
          <h2 className="text-2xl font-bold text-[#003322]">Shilingi Android App</h2>
          {privacySections.map((section, index) => (
            <PrivacySection key={index} title={section.title} content={section.content} />
          ))}
        </div>

        <div id="website" className="scroll-mt-28 space-y-10 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold text-[#003322]">
            The Shilingi Times Website (shilingi.net)
          </h2>
          {websitePrivacySections.map((section, index) => (
            <PrivacySection key={index} title={section.title} content={section.content} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
