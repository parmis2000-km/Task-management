import { verifyAdmin } from "@/lib/adminVerify";
import { corsHeaders } from "@/lib/corsHeaders";
import mongo from "@/lib/mongodb";
import { PublicNoteSchema } from "@/schemas/notes";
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
    const { publicNote } = await request.json();
    console.log("bc note:", publicNote);

    const parsedDate = PublicNoteSchema.safeParse({ publicNote });
    if (!parsedDate.success) {
      return Response.json(
        { message: "داده‌های ارسالی معتبر نیستند." },
        { status: 400, headers: corsHeaders },
      );
    }

    const checkNote = await db
      .collection(process.env.MONGODB_NOTES_COLLECTION)
      .find()
      .toArray();
    if (checkNote.length === 3) {
      return Response.json(
        {
          message:
            "حداکثر سه اطلاعیه قابل ثبت است. جهت ادامه، اطلاعیه های قبلی را حذف نمایید.",
        },
        { status: 409, headers: corsHeaders },
      );
    }

    const note = {
      message: parsedDate.data.publicNote,
      createdAt: new Date(),
    };
    const notes = await db
      .collection(process.env.MONGODB_NOTES_COLLECTION)
      .insertOne(note);

    if (notes.acknowledged === true) {
      return Response.json(
        {
          message: "اطلاعیه با موفقیت ساخته شد!",
        },
        { status: 200, headers: corsHeaders },
      );
    }
  } catch (error) {
    console.log("backend create public note error:", error);

    return Response.json(
      {
        message: "خطا در ساخت اطلاعیه.",
      },
      { status: 500, headers: corsHeaders },
    );
  }
}

export async function GET() {
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const db = await mongo;
    const notes = await db
      .collection(process.env.MONGODB_NOTES_COLLECTION)
      .find()
      .toArray();
    if (!notes) {
      return Response.json(
        { message: "اطلاعیه ای یافت نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }

    return Response.json(
      { notes: notes },
      {
        status: 200,
        headers: corsHeaders,
      },
    );
  } catch (error) {
    console.log("backend GET PublicNotes error:", error);
    return Response.json(
      { message: "خطا در دریافت اطلاعات" },
      {
        status: 500,
        headers: corsHeaders,
      },
    );
  }
}

export async function DELETE(request) {
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const noteId = await request.json();
    if (!ObjectId.isValid(noteId)) {
      return Response.json(
        { message: "شناسه اطلاعیه معتبر نیست." },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }
    const db = await mongo;
    const targetNote = await db
      .collection(process.env.MONGODB_NOTES_COLLECTION)
      .findOne({ _id: new ObjectId(noteId) });

    if (!targetNote) {
      return Response.json(
        { message: "اطلاعیه یافت نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }
    const deleteTargetNote = await db
      .collection(process.env.MONGODB_NOTES_COLLECTION)
      .deleteOne({ _id: new ObjectId(noteId) });

    if (deleteTargetNote.deletedCount === 0) {
      return Response.json(
        { message: "خطا در حذف اطلاعیه" },
        {
          status: 500,
          headers: corsHeaders,
        },
      );
    }

    if (!deleteTargetNote.acknowledged) {
        return Response.json(
        { message: "خطا در حذف اطلاعیه" },
        {
          status: 500,
          headers: corsHeaders,
        },
      );
    }

    return Response.json(
      { message: "اطلاعیه با موفقیت حذف شد." },
      {
        status: 200,
        headers: corsHeaders,
      },
    );
  } catch (error) {
    console.log("backend delete note error:", error);
    return Response.json(
      { message: "خطا در حذف اطلاعیه" },
      {
        status: 500,
        headers: corsHeaders,
      },
    );
  }
}
