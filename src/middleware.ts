import { NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE = "admin_session";

// Page routes that require a logged-in admin session.
const PROTECTED_PAGE_PREFIXES = [
  "/dashboard",
  "/listings",
  "/leads",
  "/agents",
  "/transactions",
  "/settings",
];

// API routes that only the admin dashboard should be able to call.
// (The public site reads MongoDB directly in server components, so it
// never needs these — safe to lock them all down.)
const PROTECTED_API_PREFIXES = [
  "/api/listings",
  "/api/leads",
  "/api/agents",
  "/api/transactions",
  "/api/dashboard",
  "/api/search",
  "/api/settings",
];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = req.cookies.get(SESSION_COOKIE)?.value;
  const isAuthenticated = !!session && session === process.env.ADMIN_PASSWORD;

  if (isAuthenticated) {
    return NextResponse.next();
  }

  const isProtectedApi = PROTECTED_API_PREFIXES.some((p) => pathname.startsWith(p));
  if (isProtectedApi) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const isProtectedPage = PROTECTED_PAGE_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
  if (isProtectedPage) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/listings/:path*",
    "/leads/:path*",
    "/agents/:path*",
    "/transactions/:path*",
    "/settings/:path*",
    "/api/listings/:path*",
    "/api/leads/:path*",
    "/api/agents/:path*",
    "/api/transactions/:path*",
    "/api/dashboard/:path*",
    "/api/search/:path*",
    "/api/settings/:path*",
  ],
};
