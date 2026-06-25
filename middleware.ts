import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const authCookie = request.cookies.get("admin_session");

  // Protect all /admin routes
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!authCookie || authCookie.value !== "authenticated") {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  }

  // Redirect /login to /admin if already logged in
  if (request.nextUrl.pathname.startsWith("/login")) {
    if (authCookie && authCookie.value === "authenticated") {
      const url = request.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};
