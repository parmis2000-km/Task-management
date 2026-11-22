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

export async function GET(request, { params }) {
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const db = await mongo;
    const {userId} = await params
    
    if (!ObjectId.isValid(userId)) {
      return Response.json(
        { message: "شناسه کاربر معتبر نیست." },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }
    const notes = await db
      .collection(process.env.MONGODB_PRIVATE_NOTES_COLLECTION)
      .find({userId: new ObjectId(userId)})
      .toArray();
    if (!notes) {
      return Response.json(
        { message: "پیامی یافت نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }

    console.log("bc notes:" , notes);
    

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

export async function DELETE(request , {params}) {
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const noteId = await request.json();
    if (!ObjectId.isValid(noteId)) {
      return Response.json(
        { message: "شناسه پیام معتبر نیست." },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }
     const {userId} = await params
    
    if (!ObjectId.isValid(userId)) {
      return Response.json(
        { message: "شناسه کاربر معتبر نیست." },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }
    const db = await mongo;
    const targetNote = await db
      .collection(process.env.MONGODB_PRIVATE_NOTES_COLLECTION)
      .findOne({ _id: new ObjectId(noteId) , userId: new ObjectId(userId)});

    if (!targetNote) {
      return Response.json(
        { message: "پیام یافت نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }
    const deleteTargetNote = await db
      .collection(process.env.MONGODB_PRIVATE_NOTES_COLLECTION)
      .deleteOne({ _id: new ObjectId(noteId), userId: new ObjectId(userId) });

    if (deleteTargetNote.deletedCount === 0) {
      return Response.json(
        { message: "خطا در حذف پیام" },
        {
          status: 500,
          headers: corsHeaders,
        },
      );
    }

    if (!deleteTargetNote.acknowledged) {
        return Response.json(
        { message: "خطا در حذف پیام" },
        {
          status: 500,
          headers: corsHeaders,
        },
      );
    }

    return Response.json(
      { message: "پیام با موفقیت حذف شد." },
      {
        status: 200,
        headers: corsHeaders,
      },
    );
  } catch (error) {
    console.log("backend delete note error:", error);
    return Response.json(
      { message: "خطا در حذف پیام" },
      {
        status: 500,
        headers: corsHeaders,
      },
    );
  }
}
