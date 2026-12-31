import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SITE_PUBLISHED } from "./site";

const HOLDING_HEADER = "x-site-holding";

function withHoldingHeader(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(HOLDING_HEADER, "1");
  return requestHeaders;
}

export function middleware(request: NextRequest) {
  if (SITE_PUBLISHED) return NextResponse.next();

  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/Pages/admin") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  if (pathname === "/under-construction" || pathname.startsWith("/under-construction/")) {
    return NextResponse.next({
      request: { headers: withHoldingHeader(request) },
    });
  }

  const url = request.nextUrl.clone();
  url.pathname = "/under-construction";
  return NextResponse.rewrite(url, {
    request: { headers: withHoldingHeader(request) },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
