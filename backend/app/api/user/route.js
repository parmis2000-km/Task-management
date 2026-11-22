import { verifyUser } from "@/lib/userVerify";
import { corsHeaders } from "@/lib/corsHeaders";
import { verifyJwt } from "@/lib/jwt";
import mongo from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { cookies } from "next/headers";
import { userSchema } from "@/schemas/profile";

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function GET() {
  const authError = await verifyUser();

  if (authError) {
    return authError;
  }

  try {
    const session = await cookies();
    const cookie = session.get("token")?.value;
    const payload = await verifyJwt(cookie);
    const userId = payload.userId;
    const db = await mongo;

    const user = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .findOne({ _id: new ObjectId(userId) }, { projection: { password: 0 } });
    if (!user) {
      return Response.json(
        { message: "کاربر یافت نشد، دوباره وارد شوید." },
        { status: 404, headers: corsHeaders },
      );
    }

    return Response.json(
      { user: user },

      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log("backend one user data error:", error);
    return Response.json(
      { message: "خطا در دریافت اطلاعات" },
      { status: 500, headers: corsHeaders },
    );
  }
}

export async function PUT(request, { params }) {
  const authError = await verifyUser();

  if (authError) {
    return authError;
  }

  try {
    const session = await cookies();
    const cookie = session.get("token")?.value;
    const payload = await verifyJwt(cookie);
    const userId = payload.userId;
    if (!ObjectId.isValid(userId)) {
      return Response.json(
        { message: "شناسه کاربر معتبر نیست." },
        { status: 401, headers: corsHeaders },
      );
    }
    const db = await mongo;
    const user = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .findOne({ _id: new ObjectId(userId) }, { projection: { password: 0 } });
    if (!user) {
      return Response.json(
        { message: "کاربر یافت نشد، دوباره وارد شوید." },
        { status: 404, headers: corsHeaders },
      );
    }

    const frontData = await request.json();

    const parsedData = userSchema.safeParse(frontData);
    if (!parsedData.success) {
      console.log("backend parsedData put user profile:", parsedData.error);
      return Response.json(
        {
          message: "اطلاعات ارسالی معتبر نیست.",
          errors: parsedData.error.issues,
        },
        { status: 400, headers: corsHeaders },
      );
    }

    const checkEmail = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .findOne({ email: parsedData.data.email });
    if (checkEmail) {
      return Response.json(
        {
          message: "ایمیل تکراری است.",
        },
        {
          status: 409,
          headers: corsHeaders,
        },
      );
    }

    const checkPhone = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .findOne({ phone: parsedData.data.phone });

    if (checkPhone) {
      return Response.json(
        {
          message: "شماره موبایل تکراری است.",
        },
        {
          status: 409,
          headers: corsHeaders,
        },
      );
    }
    const updateUser = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .updateOne({ _id: new ObjectId(userId) }, { $set: parsedData.data });

    console.log("updateUser:", updateUser);

    if (!updateUser.acknowledged) {
      return Response.json(
        {
          message: "خطا در ویرایش اطلاعات.",
        },
        { status: 500, headers: corsHeaders },
      );
    }
    if (updateUser.matchedCount === 0) {
      return Response.json(
        { message: "کاربر موردنظر پیدا نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }
    if (updateUser.modifiedCount === 0) {
      return Response.json(
        {
          message: "تغییری برای دخیره وجود ندارد.",
          modifiedCount: true,
        },
        { status: 200, headers: corsHeaders },
      );
    }

    return Response.json(
      { message: "اطلاعات با موفقیت ویرایش شد!" },
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log("backend one user put error:", error);
    return Response.json(
      { message: "خطا در ویرایش اطلاعات" },
      { status: 500, headers: corsHeaders },
    );
  }
}
