import { corsHeaders } from "@/lib/corsHeaders";
import mongo from "@/lib/mongodb";
import { createSession } from "@/lib/session";
import { SignInSchema } from "@/schemas/auth";
import bcrypt from "bcrypt";

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function POST(request) {
  const db = await mongo;

  const data = await request.json();

  const phone = data.phone;
  const password = data.password;

  const parsedData = SignInSchema.safeParse({ phone, password });
  if (!parsedData.success) {
    console.log("backend parseddats");

    return Response.json(
      {
        message: parsedData.error.flatten().fieldErrors,
      },
      {
        status: 400,
        headers: corsHeaders,
      },
    );
  }
  const user = await db
    .collection(process.env.MONGODB_USERS_COLLECTION)
    .findOne({ phone: parsedData.data.phone });

  if (!user) {
    console.log("backend user");
    return Response.json(
      {
        message: "کاربر با این ایمیل یافت نشد.",
      },
      {
        status: 404,
        headers: corsHeaders,
      },
    );
  }

  const dbPassword = await bcrypt.compare(
    parsedData.data.password,
    user.password,
  );

  if (!dbPassword) {
    console.log("backend dbPassword");
    return Response.json(
      {
        message: "رمز عبور اشتباه است.",
      },
      {
        status: 401,
        headers: corsHeaders,
      },
    );
  }

   if (user.role !== "admin" && user.role !== "user") {
    console.log("backend no role");
    return Response.json(
      { status: 403, headers: corsHeaders },
      { message: "خطا در ورود. نقش کاربر مشخص نیست." },
    );
  }

  if (user.role === "admin") {
    await createSession(user._id.toString(), user.role);

    return Response.json(
      { message: "مدیر خوش آمدید!" , role: user.role },
      { status: 200, headers: corsHeaders },
    );
  }
  if (user.role === "user") {
    console.log("backend user role");
    await createSession(user._id.toString(), user.role);
    return Response.json(
      { message: "خوش آمدید!", role: user.role },
      { status: 200, headers: corsHeaders },
    );
  }
 

  return Response.json({
    status: 204,
    headers: corsHeaders,
  });
}
