import { corsHeaders } from "@/lib/corsHeaders";
import { verifyJwt } from "@/lib/jwt";
import mongo from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { cookies } from "next/headers";

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function GET(request) {
  const db = await mongo;
  const session = await cookies();
  const cookie = session.get("token")?.value;
  if (!cookie) {
    return Response.json(
      { message: "احراز هویت لازم است" },
      { status: 401, headers: corsHeaders },
    );
  }

  try {
    const payload = await verifyJwt(cookie);
    
    if (!payload) {
      return Response.json(
        { message: "توکن وجود ندارد" },
        { status: 401, headers: corsHeaders },
      );
    }

    return Response.json(
      {
        userData: {
          role: payload.role,
          id: payload.userId,
       
        },
      },
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log(error);
    
    return Response.json(
      { message: "توکن نامعتبر یا منقضی شده است" },
      { status: 401, headers: corsHeaders },
    );
  }

  
}
