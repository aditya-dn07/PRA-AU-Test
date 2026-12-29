import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Permanently redirect www to non-www so the site is standardised on the
 * non-www canonical (e.g. https://pradevelopments.com.au).
 * Sitemap and canonicals use non-www; this ensures all www traffic gets 301'd.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? request.nextUrl.host;

  if (!host || !host.startsWith("www.")) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-pathname", request.nextUrl.pathname);
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    const hostname = host?.split(":")[0].toLowerCase();
    const isTestHost = hostname === "pra-au-test.vercel.app" ||
      Boolean(hostname?.startsWith("pra-au-test-") && hostname.endsWith(".vercel.app"));
    if (isTestHost || process.env.VERCEL_ENV === "preview") {
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return response;
  }

  const nonWwwHost = host.replace(/^www\./, "");
  const url = request.nextUrl.clone();
  url.protocol = "https:";
  url.host = nonWwwHost;

  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: [
    /*
     * Match all pathnames except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon, etc.
     */
    "/((?!_next/static|_next/image|favicon).*)",
  ],
};
