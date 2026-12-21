import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { APP_URL, TIMES_URL, getHostname } from "@/lib/site";

const TIMES_HOST = getHostname(TIMES_URL, "shilingitimes.vercel.app");
const APP_HOST = getHostname(APP_URL, "shilingiapp.vercel.app");

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get("host")?.split(":")[0];

  // 1. Bypass Payload admin, studio redirect, api, feeds, legal pages, join redirect, well-known, and root metadata
  const isBypassPath =
    url.pathname.startsWith("/.well-known") ||
    url.pathname.startsWith("/admin") ||
    url.pathname.startsWith("/studio") ||
    url.pathname.startsWith("/api") ||
    url.pathname.startsWith("/privacy") ||
    url.pathname.startsWith("/terms") ||
    url.pathname.startsWith("/join") ||
    url.pathname === "/feed.xml" ||
    url.pathname === "/ads.txt" ||
    url.pathname === "/sitemap.xml" ||
    url.pathname === "/robots.txt";

  if (isBypassPath) {
    return NextResponse.next();
  }

  // 2. Handling the dedicated Blog Domain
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

  // 3. Handling the Main App Domain
  if (host === APP_HOST && url.pathname.startsWith("/times")) {
    const cleanPath = url.pathname.replace(/^\/times/, "");
    return NextResponse.redirect(new URL(`${TIMES_URL}${cleanPath}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api|admin).*)"],
};
