import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;

  // 로그인 안 했는데 대시보드 들어가려고 하면 로그인으로 쫓아냄
  if (req.nextUrl.pathname.startsWith("/dashboard") && !token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

// API 호출 경로도 포함시켜서 보호함
export const config = {
  matcher: ["/dashboard/:path*", "/api/finance/:path*"],
};
