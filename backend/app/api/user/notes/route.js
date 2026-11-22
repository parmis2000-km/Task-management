import { corsHeaders } from "@/lib/corsHeaders";
import mongo from "@/lib/mongodb";
import { verifyUser } from "@/lib/userVerify";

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
