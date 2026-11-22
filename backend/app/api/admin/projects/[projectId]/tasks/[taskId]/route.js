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

export async function GET(request, { params }) {
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const db = await mongo;
    const { projectId } = await params;
    const { taskId } = await params;

    if (!ObjectId.isValid(projectId)) {
      return Response.json(
        { message: "شناسه پروژه معتبر نیست." },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }

    if (!ObjectId.isValid(taskId)) {
      return Response.json(
        { message: "شناسه وظیفه معتبر نیست." },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }

     const project = await db.collection(process.env.MONGODB_PROJECTS_COLLECTION).findOne({_id: new ObjectId(projectId)})

     if (!project) {
      return Response.json(
        { message: "پروژه یافت نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }
console.log("bc project:" , project.projectName);

    const task = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .findOne(
        {
          _id: new ObjectId(projectId),
          "task._id": new ObjectId(taskId),
        },
        {
          projection: {
            task: {
              $elemMatch: {
                _id: new ObjectId(taskId),
              },
            },
          },
        },
      );

     
      
      

    if (!task) {
      return Response.json(
        { message: "وظیفه یافت نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }
    return Response.json(
      {
        task: task.task[0],
        project: project.projectName
      },
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log("backend one task error:", error);

    return Response.json(
      { message: "خطا در دریافت اطلاعات." },
      {
        status: 500,
        headers: corsHeaders,
      },
    );
  }
}
