import { cookies } from "next/headers";
import { corsHeaders } from "./corsHeaders";
import { verifyJwt } from "./jwt";

export async function verifyAdmin() {
    const session = await cookies();
  const cookie = session.get("token")?.value;
  if (!cookie) {
    return Response.json(
      { message: "احراز هویت لازم است", redirectTo: "/sign-in" },
      { status: 401, headers: corsHeaders },
    );
  }

  const payload = await verifyJwt(cookie);

  if (!payload) {
    return Response.json(
      { message: "توکن وجود ندارد", redirectTo: "/sign-in" },
      { status: 401, headers: corsHeaders },
    );
  }

  if (payload.role !== "admin") {
    return Response.json(
      { message: "شما به این بخش دسترسی ندارید.", redirectTo: "/sign-in" },
      { status: 403, headers: corsHeaders },
    );
  }

  return null;
}
