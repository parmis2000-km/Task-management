import { verifyAdmin } from "@/lib/adminVerify";
import { corsHeaders } from "@/lib/corsHeaders";

import mongo from "@/lib/mongodb";
import { createProject, editProject } from "@/schemas/project";
import { ObjectId } from "mongodb";

export async function OPTIONS() {
  console.log("OPTION HINT");

  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function GET(request, { params }) {
  

   const db = await mongo;
  const authError = await verifyAdmin();
  if (authError) {
    return authError;
  }

  try {
    const { projectId } = await params;
    if (!ObjectId.isValid(projectId)) {
        return Response.json(
        { message: "شناسه پروژه معتبر نیست." },
        { status: 400, headers: corsHeaders },
      );
    }
    // console.log("get one projectId and what sent to front:" , projectId);
    
    const oneProject = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .findOne({ _id: new ObjectId(projectId) });
      
    // console.log("get one project db and what sent to front:", oneProject);

    if (!oneProject) {
      return Response.json([], { status: 200, headers: corsHeaders });
    }

    return Response.json(
      {
        oneProject: oneProject,
      },
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    // console.log(error);

    return Response.json(
      { message: "توکن نامعتبر یا منقضی شده است" },
      { status: 401, headers: corsHeaders },
    );
  }
}

// export async function POST(params) {

// }

export async function PUT(request, { params }) {
  const db = await mongo;

  const authError = await verifyAdmin();
  if (authError) {
    return authError;
  }

  try {
    const oneProject = await request.json();
console.log("get one project from front after put no.1:" , oneProject);

    const { projectId } = await params;
    if (!ObjectId.isValid(projectId)) {
      return Response.json(
        { message: "شناسه پروژه معتبر نیست." },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }

    const project = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .findOne({ _id: new ObjectId(projectId) });
console.log("get one project from db after put no.2:" , project);

    if (oneProject === project) {
      console.log("test project");
    }

    if (!project) {
      return Response.json(
        {
          message: "پروژه یافت نشد.",
        },
        { status: 404, headers: corsHeaders },
      );
    }

    const parsedData = editProject.safeParse({
      ...oneProject,
      deadline: new Date(oneProject.deadline),
    });

    console.log("parsedData in put, datas from front:" , parsedData);
    

    if (!parsedData.success) {
      return Response.json(
        {
          message: "اطلاعات ارسال‌شده معتبر نیست.",
          errors: parsedData.error.flatten().fieldErrors,
        },
        { status: 400, headers: corsHeaders },
      );
    }
    
  

    const tasks = parsedData.data.task.map((task) => ({
      ...task,
      _id: task._id ? new ObjectId(task._id) : new ObjectId(),
    }));



    //   console.log("bc oneproject:", oneProject);
    // console.log("bc project:", project);
    // console.log("bc parsedData:", parsedData);
    console.log("bc tasks in put, edit one project:", tasks);




    const membersId = parsedData.data.members.map((id) => new ObjectId(id));
    const checkMembers = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .find({
        _id: { $in: membersId },
      })
      .project({ _id: 1 })
      .toArray();

    if (checkMembers.length !== membersId.length) {
      return Response.json(
        {
          message: "عضو / اعضایی ثبت نشده است.",
        },
        { status: 404, headers: corsHeaders },
      );
    }
    const targetProject = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .updateOne(
        { _id: new ObjectId(projectId) },
        { $set: { ...parsedData.data, task: tasks } },
      );

    if (targetProject.modifiedCount === 0 ) {
      console.log("bc targetProject:", targetProject);

      return Response.json(
        {
          message: "تغییری برای دخیره وجود ندارد.",
          modifiedCount: true,
        },
        { status: 200, headers: corsHeaders },
      );
    }
    if (targetProject.matchedCount === 0) {
        return Response.json(
        { message: "پروژه موردنظر پیدا نشد." },
        {
          status: 404,
          headers: corsHeaders,
        },
      );
    }
    if (!targetProject.acknowledged) {
      return Response.json(
        {
          message: "خطا در ویرایش اطلاعات.",
        },
        { status: 500, headers: corsHeaders },
      );
    }

    return Response.json(
      {
        message: "ویرایش با موفقیت انجام شد!",
      },
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log("backend PUT project error:", error);
    return Response.json(
      {
        message: "خطای سرور.",
      },
      {
        status: 500,
        headers: corsHeaders,
      },
    );
  }
}
