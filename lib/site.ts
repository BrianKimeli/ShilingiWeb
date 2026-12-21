export const SITE_NAME = "The Shilingi Times";
export const SITE_TAGLINE = "Your Financial Daily";
export const APP_NAME = "Shilingi";

export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ??
  "https://shilingiapp.vercel.app";

export const TIMES_URL =
  process.env.NEXT_PUBLIC_TIMES_URL?.replace(/\/$/, "") ??
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://shilingitimes.vercel.app";

export const SITE_URL = TIMES_URL;

export const SITE_DESCRIPTION =
  "Practical reporting on money, markets, business, and personal finance across East Africa.";

export function getHostname(url: string, fallback: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return fallback;
  }
}
