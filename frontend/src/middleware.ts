import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const RESERVED_SUBDOMAINS = new Set(["", "www", "api", "admin", "mail", "cdn"]);
const ROOT_DOMAINS = ["ipmjateng.or.id", "localhost"];

function extractSubdomain(hostHeader: string): string | null {
  const host = hostHeader.split(":")[0].toLowerCase().trim();
  if (!host || host === "127.0.0.1") return null;

  for (const root of ROOT_DOMAINS) {
    if (host === root) return null;
    if (host.endsWith(`.${root}`)) {
      const sub = host.slice(0, -(root.length + 1));
      if (!sub || sub.includes(".") || RESERVED_SUBDOMAINS.has(sub)) {
        return null;
      }
      return sub;
    }
  }
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/admin") ||
    pathname === "/favicon.ico" ||
    /\.(svg|png|jpg|jpeg|webp|gif|ico|css|js|woff2|pdf)$/i.test(pathname)
  ) {
    return NextResponse.next();
  }

  const hostHeader = request.headers.get("host") || "";
  const subdomain = extractSubdomain(hostHeader);

  if (subdomain) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-site-mode", "subdomain");
    requestHeaders.set("x-department-slug", subdomain);

    if (pathname.startsWith(`/bidang/${subdomain}`)) {
      return NextResponse.next({ request: { headers: requestHeaders } });
    }

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = `/bidang/${subdomain}${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-site-mode", "path");
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
