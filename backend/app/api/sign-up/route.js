import { corsHeaders } from "@/lib/corsHeaders";
import mongo from "@/lib/mongodb";
import { SignUpSchema } from "@/schemas/auth";
import bcrypt from "bcrypt";

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders
  });
}

export async function POST(request) {
  const db = await mongo;

  const data = await request.json();

  const parsedData = SignUpSchema.safeParse(data);

  if (!parsedData.success) {
    return Response.json(
      {
        errors: parsedData.error.flatten().fieldErrors,
      },
      {
        status: 400,
      },
    );
  }

  const hashedPassword = await bcrypt.hash(parsedData.data.password, 10);

  // تکراری بودن اطلاعات ثبت نامی
  const checkEmail = await db.collection(process.env.MONGODB_USERS_COLLECTION).findOne({email: parsedData.data.email})
  if (checkEmail) {
    
  return Response.json(
    {
      message: "ایمیل تکراری است.",
    },
    {
      status: 409,
      headers: corsHeaders
    },
  );
  }
  const checkPhone = await db.collection(process.env.MONGODB_USERS_COLLECTION).findOne({phone: parsedData.data.phone})

    if (checkPhone) {
    
  return Response.json(
    {
      message: "شماره موبایل تکراری است.",
    },
    {
      status: 409,
      headers: corsHeaders
    },
  );
  }

  const addUser = await db
    .collection(process.env.MONGODB_USERS_COLLECTION)
    .insertOne({ ...parsedData.data, password: hashedPassword, role: "user", userStatus: "active", note: []});

  if (!addUser.acknowledged) {
    return Response.json(
      {
        message: "خطا در ثبت نام",
      },
      {
        status: 500,
      },
    );
  }

  return Response.json(
    {
      message: "ثبت نام با موفقیت انجام شد!",
    },
    {
      status: 200,
      headers: corsHeaders
    },
  );
}
