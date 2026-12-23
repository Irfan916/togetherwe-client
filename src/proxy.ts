import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const privatePaths = [
  "/dashboard",
  "/create-event",
  "/manage-events",
  "/joined-events",
  "/profile",
];

/**
 * Optimistic guard for private routes: without a session cookie, redirect to
 * Login before rendering. The pages themselves still verify the real session
 * on the server, and a logged-in user reloading a private route keeps their
 * cookie, so they are never bounced to Login.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPrivate = privatePaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  if (!isPrivate) return NextResponse.next();

  const hasSessionCookie = request.cookies
    .getAll()
    .some((cookie) => cookie.name.includes("session_token"));

  if (!hasSessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/create-event/:path*",
    "/manage-events/:path*",
    "/joined-events/:path*",
    "/profile/:path*",
  ],
};
