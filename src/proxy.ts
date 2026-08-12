import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. EXCLUDE API routes completely! Let the backend handle login/logout!
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  // 2. EXCLUDE static assets
  const isStaticAsset =
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/images/") ||
    pathname.startsWith("/fonts/") ||
    pathname === "/favicon.ico";

  if (isStaticAsset) {
    return NextResponse.next();
  }

  // 3. Public Routes (Let unauthenticated users see these)
  const publicRoutes = [
    "/login",
    "/about",
    "/services",
    "/blog",
    "/contact",
    "/signup",
  ];
  const isPublicRoute = publicRoutes.includes(pathname);

  if (isPublicRoute) {
    return NextResponse.next();
  }

  // 4. PROTECTED ROUTES: If they try to access dashboard pages without a token,
  // let the CLIENT handle the redirect. This prevents redirect loops.
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
