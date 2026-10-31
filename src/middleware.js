import { NextResponse } from "next/server";

import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/adminAuthEdge";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // 1. Redirect uppercase URLs to lowercase URLs
  const lowercasePath = pathname.toLowerCase();

  if (pathname !== lowercasePath) {
    const url = request.nextUrl.clone();
    url.pathname = lowercasePath;

    return NextResponse.redirect(url, 308);
  }

  // 2. Allow admin login page
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // 3. Protect all other admin pages
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;

    const session = await verifyAdminSessionToken(token);

    if (!session) {
      const loginUrl = new URL("/admin/login", request.url);

      return NextResponse.redirect(loginUrl);
    }
  }

  // 4. Allow other requests
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
