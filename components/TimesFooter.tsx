import Link from "next/link";
import { APP_NAME, APP_URL, SITE_NAME } from "@/lib/site";
import { getSiteSettings, hasPlatformSupportOptions } from "@/lib/payload-articles";
import SupportPlatformButton from "@/components/times/SupportPlatformButton";

export default async function TimesFooter() {
  const siteSettings = await getSiteSettings();
  const showSupport = hasPlatformSupportOptions(siteSettings);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-10 text-[var(--ink-secondary)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="times-masthead text-lg font-bold italic tracking-tight text-[var(--ink-primary)]">
              {SITE_NAME}
            </h3>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-[var(--ink-secondary)]">
              Clear, grounded reporting on personal finance, business, markets, tech, and policy across East Africa.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
              Topics
            </h4>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium">
              <li>
                <Link href="/times/category/tech" className="hover:text-[var(--accent)]">
                  Tech
                </Link>
              </li>
              <li>
                <Link href="/times/category/business" className="hover:text-[var(--accent)]">
                  Business
                </Link>
              </li>
              <li>
                <Link href="/times/category/markets" className="hover:text-[var(--accent)]">
                  Markets
                </Link>
              </li>
              <li>
                <Link href="/times/category/wealth" className="hover:text-[var(--accent)]">
                  Wealth
                </Link>
              </li>
              <li>
                <Link href="/times/category/policy" className="hover:text-[var(--accent)]">
                  Policy
                </Link>
              </li>
              <li>
                <Link href="/times/category/money" className="hover:text-[var(--accent)]">
                  Money
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
              Platform
            </h4>
            <ul className="mt-3 space-y-2 text-xs font-medium">
              <li>
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent)] hover:underline"
                >
                  {APP_NAME} App
                </a>
              </li>
              {showSupport && (
                <li>
                  <SupportPlatformButton
                    settings={siteSettings}
                    label="Support Our Reporting"
                  />
                </li>
              )}
              <li>
                <Link href="/contact" className="hover:text-[var(--accent)]">
                  Contact &amp; Partnerships
                </Link>
              </li>
              <li>
                <Link href="/feed.xml" target="_blank" className="hover:text-[var(--accent)]">
                  RSS Feed
                </Link>
              </li>
              <li>
                <Link href="/times/privacy" className="hover:text-[var(--accent)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/times/terms" className="hover:text-[var(--accent)]">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--ink-muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p>Independent financial journalism for East Africa and beyond.</p>
        </div>
      </div>
    </footer>
  );
}
