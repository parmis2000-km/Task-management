import { cookies } from "next/headers";
import { createJwt } from "./jwt";

export async function createSession(userId, role) {
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const session = await createJwt({ userId, role, expiresAt });
  const cookieStorage = await cookies();

  cookieStorage.set("token", session, {
    httpOnly: true,
    expires: expiresAt,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function deleteSession() {
  const cookieStorage = await cookies();
  cookieStorage.delete("token");
}
