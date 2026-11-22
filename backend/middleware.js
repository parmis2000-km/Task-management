import { NextResponse } from "next/server";
import { verifyJwt } from "./lib/jwt";

export async function middleware(request) {
    if (request.method === "OPTIONS") {
    return NextResponse.next();
  }
  const session = request.cookies.get("token")?.value;
  

  if (!session) {
    return NextResponse.json(
      { message: "احراز هویت لازم است" },
      { status: 401 }
    );
  }

  try {
    const payload = await verifyJwt(session);
    const pathname = request.nextUrl.pathname;

    if (
      pathname.startsWith("/api/admin") &&
      payload.role !== "admin"
    ) {
      return NextResponse.json(
        { message: "دسترسی غیرمجاز" },
        { status: 403 }
      );
    }

    if (
      pathname.startsWith("/api/user") &&
      payload.role !== "user"
    ) {
      return NextResponse.json(
        { message: "دسترسی غیرمجاز" },
        { status: 403 }
      );
    }

    return NextResponse.next();
  } catch {
    return NextResponse.json(
      { message: "توکن نامعتبر یا منقضی شده است" },
      { status: 401 }
    );
  }
}



export const config= {
    matcher: ["/api/admin/:path*", "/api/user/:path*"]
}