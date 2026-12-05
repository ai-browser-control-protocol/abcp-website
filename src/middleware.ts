/**
 * Middleware: geo-routing first, then locale prefixing.
 *
 * Mainland-China visitors (x-vercel-ip-country === "CN") landing on the global
 * webcross.ai are redirected to the filed webcrossai.cn, where the EdgeOne side
 * performs the reverse rule for non-mainland visitors. A short-lived cookie on
 * the redirecting domain guards against loops caused by the two platforms'
 * IP-geo databases disagreeing (VPN, border carriers): after at most two hops
 * the visitor settles on one site.
 */
import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { isChinaHost, isGlobalHost, isSiteRegion, site } from "@/content/site";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

const CHINA_DOMAIN = site.chinaHosts[0];
const GEO_COOKIE = "geo-settled";
const GEO_COOKIE_MAX_AGE = 60 * 60 * 24;

export default function middleware(request: NextRequest) {
  const firstSegment = request.nextUrl.pathname.split("/")[1];
  if (isSiteRegion(firstSegment)) {
    return new NextResponse(null, { status: 404 });
  }

  const host = (request.headers.get("host") ?? request.nextUrl.host)
    .split(":", 1)[0]
    .toLowerCase();
  const country = request.headers.get("x-vercel-ip-country");
  const accept = request.headers.get("accept") ?? "";
  // RSC payload requests (router prefetch/navigation) must not be geo-redirected.
  // Note: `next start` strips the RSC header, so also match the x-component Accept
  // signature and the _rsc query param used by client-side router requests.
  const isRscRequest =
    request.headers.has("rsc") ||
    accept.includes("text/x-component") ||
    request.nextUrl.searchParams.has("_rsc");

  const shouldRedirect =
    request.method === "GET" &&
    !isRscRequest &&
    isGlobalHost(host) &&
    country === "CN" &&
    !request.cookies.has(GEO_COOKIE);

  if (shouldRedirect) {
    const target = new URL(`https://${CHINA_DOMAIN}${request.nextUrl.pathname}${request.nextUrl.search}`);
    const response = NextResponse.redirect(target, 302);
    response.cookies.set(GEO_COOKIE, "1", {
      path: "/",
      maxAge: GEO_COOKIE_MAX_AGE,
      sameSite: "lax",
    });
    return response;
  }

  const localized = intlMiddleware(request);
  if (localized.headers.has("location")) return localized;

  const destination = new URL(localized.headers.get("x-middleware-rewrite") ?? request.url);
  const region = isChinaHost(host) || host === site.chinaOriginHost ? "cn" : "global";
  destination.pathname = `/${region}${destination.pathname}`;

  // Routing must preserve next-intl's request headers, response headers and locale cookie.
  localized.headers.delete("x-middleware-next");
  return NextResponse.rewrite(destination, { headers: localized.headers });
}

export const config = {
  matcher: ["/", "/(zh|ja|ko|en)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};
