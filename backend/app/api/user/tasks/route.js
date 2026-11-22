import { verifyUser } from "@/lib/userVerify";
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

export async function GET(request, { params}) {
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
      .findOne({ _id: new ObjectId(userId) });
    if (!user) {
      return Response.json(
        { message: "کاربر یافت نشد، دوباره وارد شوید." },
        { status: 404, headers: corsHeaders },
      );
    }

  const relatedProjects = await db
  .collection(process.env.MONGODB_PROJECTS_COLLECTION)
  .aggregate([
    {
      $match: {
        "task.assignedUser._id": userId,
      },
    },
    {
      $project: {
        projectName: 1,
        deadline: 1,
        task: {
          $filter: {
            input: "$task",
            as: "task",
            cond: {
              $eq: ["$$task.assignedUser._id", userId],
            },
          },
        },
      },
    },
  ])
  .toArray();

  console.log("bc relatedProjects:" , relatedProjects);
  

    if (!relatedProjects) {
      return Response.json(
        { message: "پروژه یافت نشد." },
        { status: 404, headers: corsHeaders },
      );
    }


    
//     const projectTask = relatedProjects.flatMap((t) =>
//       t.task.filter((u) => u.assignedUser._id === userId),
//     );
// if (!projectTask) {
//       return Response.json(
//         { message: "وظیفه یافت نشد." },
//         { status: 404, headers: corsHeaders },
//       );
//     }
//     const userTask = projectTask.flatMap((u) => ({taskTitle: u.taskTitle, taskPriority: u.taskPriority , taskStatus: u.status}))

    
// console.log("userTask:" , userTask);
// console.log("relatedProjects:" , relatedProjects);

    

    return Response.json(
    { project: relatedProjects },
   
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log("backend user tasks list error:", error);
    return Response.json(
      { message: "خطا در دریافت اطلاعات" },
      { status: 500, headers: corsHeaders },
    );
  }
}
