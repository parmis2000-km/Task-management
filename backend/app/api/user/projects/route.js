import { verifyUser } from "@/lib/userVerify";
import { corsHeaders } from "@/lib/corsHeaders";
import { cookies } from "next/headers";
import mongo from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { verifyJwt } from "@/lib/jwt";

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
    const session = await cookies();
    const cookie = session.get("token")?.value;
    const payload = await verifyJwt(cookie);
    const userId = payload.userId;
    if (!ObjectId.isValid(userId)) {
      return Response.json(
        { message: "شناسه کاربر معتبر نیست." },
        { status: 401, headers: corsHeaders },
      );
    }
    const db = await mongo;
    const user = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .findOne({ _id: new ObjectId(userId) }, { projection: { password: 0 } });
    if (!user) {
      return Response.json(
        { message: "کاربر یافت نشد، دوباره وارد شوید." },
        { status: 404, headers: corsHeaders },
      );
    }

    const [targetProject] = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .aggregate([
        {
          $match: {
            "task.assignedUser._id": userId,
          },
        },
        {
          $set: {
            task: {
              $filter: {
                input: "$task",
                as: "item",
                cond: {
                  $eq: ["$$item.assignedUser._id", userId],
                  $eq: ["$$item.showInDashboard", true],
                },
              },
            },
          },
        },
        {
          $project: {
            projectName: 1,
            deadline: 1,
            task: 1
          },
        },
      ])
      .toArray();

    console.log("targetProject in user dashboard:", targetProject);

    if (targetProject.length === 0) {
      return Response.json(
        { message: "پروژه‌ای برای نمایش پیدا نشد." },
        { status: 404, headers: corsHeaders },
      );
    }
    return Response.json(
      { targetProject: targetProject },
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log("backend error:", error);
    return Response.json(
      { message: "خطا در دریافت اطلاعات" },
      { status: 500, headers: corsHeaders },
    );
  }
}
