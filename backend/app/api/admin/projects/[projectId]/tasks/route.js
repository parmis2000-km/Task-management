import { verifyAdmin } from "@/lib/adminVerify";
import { corsHeaders } from "@/lib/corsHeaders";
import mongo from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function POST(request) {
  console.log("request in back:", request);
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }
  return Response.json(
    {
      message: "hello",
    },
    {
      status: 200,
      headers: corsHeaders,
    },
  );
}

export async function DELETE(request) {
  const db = await mongo;
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const { taskId } = await request.json();
    console.log("bc taskid delete task:" , taskId);
    
    if (!ObjectId.isValid(taskId)) {
      return Response.json(
        { message: "شناسه وظیفه معتبر نیست." },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }
    const projects = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .updateOne(
        {
          "task._id": new ObjectId(taskId),
        },
        {
          $pull: {
            task: {
              _id: new ObjectId(taskId),
            },
          },
        },
      );

      console.log("projects:" , projects.task);
      
    if (projects.matchedCount === 0) {
      return Response.json(
        { message: "تسک موردنظر پیدا نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }

    return Response.json(
      {
        message: "تسک با موفقیت حذف شد!",
      },
      {
        status: 200,
        headers: corsHeaders,
      },
    );
  } catch (error) {
    console.log("backend delete task erroe:", error);
    return Response.json(
      { message: "حذف تسک انجام نشد." },
      {
        status: 500,
        headers: corsHeaders,
      },
    );
  }
}
