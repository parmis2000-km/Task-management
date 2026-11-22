import { verifyAdmin } from "@/lib/adminVerify";
import { corsHeaders } from "@/lib/corsHeaders";
import mongo from "@/lib/mongodb";
import { PrivateNoteSchema } from "@/schemas/notes";
import { ObjectId } from "mongodb";

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function POST(request) {
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const db = await mongo;
    const { privateNote, userId } = await request.json();

    const parsedDate = PrivateNoteSchema.safeParse({ privateNote, userId });
    if (!parsedDate.success) {
      return Response.json(
        { message: "داده‌های ارسالی معتبر نیستند." },
        { status: 400, headers: corsHeaders },
      );
    }

    const checkUser = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .findOne({ _id: new ObjectId(userId) });
    if (!checkUser) {
      return Response.json(
        { message: "کاربر یافت نشد." },
        { status: 404, headers: corsHeaders },
      );
    }

    const checkNote = await db
      .collection(process.env.MONGODB_PRIVATE_NOTES_COLLECTION)
      .find({userId: new ObjectId(userId)})
      .toArray();
    if (checkNote.length === 3) {
      return Response.json(
        {
          message:
            "حداکثر سه پیام برای هر کاربر قابل ثبت است. جهت ادامه، پیام های قبلی را حذف نمایید.",
        },
        { status: 409, headers: corsHeaders },
      );
    }

    const notes = await db
      .collection(process.env.MONGODB_PRIVATE_NOTES_COLLECTION)
      .insertOne(
        
          {
            message: parsedDate.data.privateNote,
            userId: new ObjectId(parsedDate.data.userId),
            createdAt: new Date(),
          },
        
      );

    if (notes.acknowledged === true) {
      return Response.json(
        {
          message: "پیام با موفقیت ساخته شد!",
        },
        { status: 200, headers: corsHeaders },
      );
    }
  } catch (error) {
    console.log("backend create public note error:", error);

    return Response.json(
      {
        message: "خطا در ساخت پیام.",
      },
      { status: 500, headers: corsHeaders },
    );
  }
}

