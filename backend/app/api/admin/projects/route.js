import { verifyAdmin } from "@/lib/adminVerify";
import { corsHeaders } from "@/lib/corsHeaders";

import mongo from "@/lib/mongodb";
import { createProject } from "@/schemas/project";
import { ObjectId } from "mongodb";

export async function OPTIONS() {
  console.log("OPTION HINT");

  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function POST(request) {
  const db = await mongo;
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const body = await request.json();
  
    const deadline = new Date(body.deadline);

    const parsedData = createProject.safeParse({ ...body, deadline });
    if (!parsedData.success) {
      return Response.json(
        {
          message: parsedData.error.flatten().fieldErrors,
        },
        {
          status: 400,
          headers: corsHeaders,
        },
      );
    }
    const rawMembers = parsedData.data.members;
    const rawtasks = parsedData.data.task;
    const tasks = rawtasks.map((task) => ({
      ...task ,
      _id: new ObjectId(),
    taskProgress: 0,
    showInDashboard: null
    }));
    

    const members = rawMembers.map((id) => new ObjectId(id));


    const projects = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .insertOne({ ...parsedData.data, members, task: tasks, status: "progressing" });
      // console.log("Project ID after insertone:", projects.insertedId);
// console.log("Task IDs after insertone:", tasks.map((task) => task._id));


console.log("what project made put bc:" , projects);
//     const allProjects = await db
//       .collection(process.env.MONGODB_PROJECTS_COLLECTION)
//       .find()
//       .toArray();
  
// console.log("bc project lists sent to front:" , allProjects[1]?.task);

    if (!projects.acknowledged) {
      return Response.json(
        {
          message: "خطا در ایجاد پروژه.",
        },
        {
          status: 500,
          headers: corsHeaders,
        },
      );
    }
     return Response.json(
    {
      message: "پروژه با موفقیت ایجاد شد!",
    },
    {
      status: 201,
      headers: corsHeaders,
    },
  );
  } catch (error) {
    console.log(error);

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

export async function GET() {
  //  const data = await request.body
// console.log("bc one projectId:" , data.projectId);
  const db = await mongo;
  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  try {
    const projects = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .find()
      .toArray();
  
console.log("bc project lists sent to front:" , projects[0]?.task);

    if (!projects) {
      return Response.json([], { status: 200, headers: corsHeaders });
    }

    return Response.json(
      {
        projectData: projects,
      },
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log(error);

    return Response.json(
      { message: "توکن نامعتبر یا منقضی شده است" },
      { status: 401, headers: corsHeaders },
    );
  }
}

export async function DELETE(request) {
  const db = await mongo;
  const { p } = await request.json();

  const authError = await verifyAdmin();

  if (authError) {
    return authError;
  }

  const project = await db
    .collection(process.env.MONGODB_PROJECTS_COLLECTION)
    .deleteOne({ _id: new ObjectId(p) });

  if (!project && !project.acknowledged) {
    return Response.json([], { status: 200, headers: corsHeaders });
  }

  return Response.json(
    {
      message: "پروژه با موفقیت حذف شد!",
    },
    {
      status: 201,
      headers: corsHeaders,
    },
  );
}
