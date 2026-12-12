import { NextRequest, NextResponse } from "next/server";

const COMING_SOON = process.env.BRIPP_COMING_SOON === "true";

export function proxy(request: NextRequest) {
  if (!COMING_SOON) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname === "/coming-soon") return NextResponse.next();

  const destination = request.nextUrl.clone();
  destination.pathname = "/coming-soon";
  return NextResponse.rewrite(destination);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?)$).*)",
  ],
};
