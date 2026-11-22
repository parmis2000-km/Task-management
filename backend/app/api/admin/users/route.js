import { verifyAdmin } from "@/lib/adminVerify";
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

export async function GET() {
  const db = await mongo;
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const users = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .find({ role: "user" })
      .toArray();
    if (!users) {
      return Response.json([], { status: 200, headers: corsHeaders });
    }

    return Response.json(
      { usersList: users },
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    return Response.json(
      { message: "توکن نامعتبر یا منقضی شده است", redirectTo: "/sign-in" },
      { status: 401, headers: corsHeaders },
    );
  }
}


export async function DELETE(request) {
   const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const userId = await request.json();
    if (!ObjectId.isValid(userId)) {
      return Response.json(
        { message: "شناسه اطلاعیه معتبر نیست." },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }
    const db = await mongo;
    const targetUser = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .findOne({ _id: new ObjectId(userId) });

    if (!targetUser) {
      return Response.json(
        { message: "کاربر یافت نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }
    const deleteTargetUser = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .deleteOne({ _id: new ObjectId(userId) });

    if (deleteTargetUser.deletedCount === 0) {
      return Response.json(
        { message: "خطا در حذف کاربر" },
        {
          status: 500,
          headers: corsHeaders,
        },
      );
    }

    if (!deleteTargetUser.acknowledged) {
        return Response.json(
        { message: "خطا در حذف کاربر" },
        {
          status: 500,
          headers: corsHeaders,
        },
      );
    }

    return Response.json(
      { message: "کاربر با موفقیت حذف شد." },
      {
        status: 200,
        headers: corsHeaders,
      },
    );
  } catch (error) {
    console.log("backend delete user error:", error);
    return Response.json(
      { message: "خطا در حذف کاربر" },
      {
        status: 500,
        headers: corsHeaders,
      },
    );
  }
}