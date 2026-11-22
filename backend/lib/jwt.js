import { jwtVerify, SignJWT } from "jose";
import { redirect } from "next/navigation";

const secretKey = process.env.JWT_SECRET_KEY_RANDOAM_STRING;
const encodedSecret = new TextEncoder().encode(secretKey);

export async function createJwt(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({
      alg: "HS256",
    })
    .setExpirationTime("1d")
    .sign(encodedSecret);
}

export async function verifyJwt(session) {
  if (!session) {
    return null;
  }
  try {
    const { payload } = await jwtVerify(session, encodedSecret, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    console.log("verifyJwt error:", error);
    redirect("/sign-in");
  }
}
