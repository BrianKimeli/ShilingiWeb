import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { APP_URL, TIMES_URL, getHostname } from "@/lib/site";

const TIMES_HOST = getHostname(TIMES_URL, "shilingi.net");
const APP_HOST = getHostname(APP_URL, "shilingi.net");

// Single-domain mode: Times lives at "/", the app landing page lives at "/app".
const SINGLE_HOST = TIMES_HOST === APP_HOST;

// Old hosts that should redirect to the canonical host in single-domain mode.
const LEGACY_HOSTS = new Set([
  "www.shilingi.net",
  "times.shilingi.net",
  "shilingitimes.vercel.app",
  "shilingiapp.vercel.app",
  "shilingi-finessekims-projects.vercel.app",
  "shilingi-fb90e4neg-finessekims-projects.vercel.app",
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "",
  process.env.VERCEL_URL ?? "",
]);

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get("host")?.split(":")[0];
  const isLocalDevHost =
    process.env.NODE_ENV !== "production" &&
    (host === "localhost" || host === "127.0.0.1");

  // Redirect Vercel project/deployment URLs before handling static or special paths,
  // preserving the complete path and query string on the canonical domain.
  if (SINGLE_HOST && host && host !== TIMES_HOST && LEGACY_HOSTS.has(host)) {
    return NextResponse.redirect(new URL(`${url.pathname}${url.search}`, TIMES_URL), 308);
  }

  // 1. Bypass Payload admin, studio redirect, api, feeds, legal pages, join redirect, well-known, and root metadata
  const isBypassPath =
    url.pathname.startsWith("/.well-known") ||
    url.pathname.startsWith("/admin") ||
    url.pathname.startsWith("/studio") ||
    url.pathname.startsWith("/api") ||
    url.pathname.startsWith("/privacy") ||
    url.pathname.startsWith("/terms") ||
    url.pathname.startsWith("/contact") ||
    url.pathname.startsWith("/join") ||
    url.pathname === "/feed.xml" ||
    url.pathname === "/ads.txt" ||
    url.pathname === "/sitemap.xml" ||
    url.pathname === "/robots.txt" ||
    // static files in /public (icons, google verification, images, etc.)
    /\.[a-z0-9]+$/i.test(url.pathname);

  if (isBypassPath) {
    return NextResponse.next();
  }

  // 2. Single-domain mode (e.g. shilingi.net serves both Times and app landing)
  if (SINGLE_HOST) {
    if (host === TIMES_HOST || isLocalDevHost) {
      // /app -> existing app landing page (root route)
      if (url.pathname === "/app" || url.pathname === "/app/") {
        url.pathname = "/";
        return NextResponse.rewrite(url);
      }

      // The Times homepage is canonical at the domain root.
      if (url.pathname === "/times" || url.pathname === "/times/") {
        return NextResponse.redirect(new URL(`/${url.search}`, TIMES_URL), 308);
      }

      if (url.pathname === "/") {
        url.pathname = "/times";
        return NextResponse.rewrite(url);
      }

      if (!url.pathname.startsWith("/times")) {
        url.pathname = `/times${url.pathname}`;
        return NextResponse.rewrite(url);
      }
    }

    return NextResponse.next();
  }

  // 3. Two-domain mode: dedicated Blog Domain
  if (host === TIMES_HOST) {
    if (url.pathname === "/") {
      url.pathname = "/times";
      return NextResponse.rewrite(url);
    }

    if (!url.pathname.startsWith("/times")) {
      url.pathname = `/times${url.pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // 4. Two-domain mode: main app domain
  if (host === APP_HOST && url.pathname.startsWith("/times")) {
    const cleanPath = url.pathname.replace(/^\/times/, "");
    return NextResponse.redirect(new URL(`${TIMES_URL}${cleanPath}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api|admin).*)"],
};
