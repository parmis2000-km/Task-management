// for gpt

import { verifyUser } from "@/lib/userVerify";
import { corsHeaders } from "@/lib/corsHeaders";
import { verifyJwt } from "@/lib/jwt";
import mongo from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { cookies } from "next/headers";
import {
  TaskProgressSchema,
  TaskStatusSchema,
} from "@/schemas/oneTaskSchema";


export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}




export async function PUT(request, { params }) {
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
        { status: 400, headers: corsHeaders },
      );
    }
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

    const { taskId } = await params;
    if (!ObjectId.isValid(taskId)) {
      return Response.json(
        { message: "شناسه وظیفه معتبر نیست." },
        { status: 400, headers: corsHeaders },
      );
    }
    const { status, taskProgress, showInDashboard } = await request.json();

    const parsedStatus = TaskStatusSchema.safeParse({
      status,
      showInDashboard,
    });
  

    if (!parsedStatus.success) {
      return Response.json(
        {
          message: "وضعیت وظیفه معتبر نیست.",
          errors: parsedStatus.error.issues,
        },
        { status: 400, headers: corsHeaders },
      );
    }

    const parsedProgress = TaskProgressSchema.safeParse({ taskProgress });
    if (!parsedProgress.success) {
      return Response.json(
        {
          message: "وضعیت پیشرفت وظیفه معتبر نیست.",
          errors: parsedProgress.error.issues,
        },
        { status: 400, headers: corsHeaders },
      );
    }

    const task = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .aggregate([
        {
          $match: {
            "task.assignedUser._id": userId,
          },
        },
        {
          $project: {
            task: {
              $filter: {
                input: "$task",
                as: "task",
                cond: {
                  $eq: ["$$task._id", new ObjectId(taskId)],
                },
              },
            },
          },
        },
      ])
      .toArray();

    if (!task || task.length === 0) {
      return Response.json(
        { message: "وظیفه یافت نشد" },

        { status: 404, headers: corsHeaders },
      );
    }

    const showInDashboardTask = await db
      .collection(process.env.MONGODB_PROJECTS_COLLECTION)
      .aggregate([
        {
          $match: {
            "task.assignedUser._id": userId,
          },
        },
        {
          $project: {
            task: {
              $filter: {
                input: "$task",
                as: "task",
                cond: {
                  $eq: [
                    "$$task.showInDashboard",
                    parsedStatus.data.showInDashboard,
                  ],
                },
              },
            },
          },
        },
      ])
      .toArray();

    if (showInDashboardTask[0].task[0].showInDashboard === true) {
      return Response.json(
        {
          message:
            "شما در حال حاضر یک وظیفه برای نمایش در داشبورد دارید. ابتدا نمایش وظیفه قبلی را غیرفعال کنید، سپس می‌توانید این وظیفه را به داشبورد اضافه کنید.",
        },
        { status: 409, headers: corsHeaders },
      );
    }
    if (parsedStatus.data.showInDashboard !== undefined) {
      const updateShowInDashboard = await db
        .collection(process.env.MONGODB_PROJECTS_COLLECTION)
        .updateOne(
          {
            "task._id": new ObjectId(taskId),
          },
          {
            $set: {
              "task.$.showInDashboard": parsedStatus.data.showInDashboard,
            },
          },
        );
      if (updateShowInDashboard.matchedCount === 0) {
        return Response.json(
          {
            message: "وظیفه موردنظر پیدا نشد یا دیگر در دسترس نیست.",
            modifiedCount: true,
          },
          { status: 404, headers: corsHeaders },
        );
      }
      if (updateShowInDashboard.modifiedCount === 0) {
        return Response.json(
          {
            message: "وضعیت نمایش این وظیفه از قبل همین بوده است.",
            modifiedCount: true,
          },
          { status: 200, headers: corsHeaders },
        );
      }
      if (!updateShowInDashboard.acknowledged) {
        return Response.json(
          {
            message: "خطا در ویرایش اطلاعات.",
          },
          { status: 500, headers: corsHeaders },
        );
      }
    }
    if (parsedStatus.data.status) {
      const updateStatus = await db
        .collection(process.env.MONGODB_PROJECTS_COLLECTION)
        .updateOne(
          {
            "task._id": new ObjectId(taskId),
          },
          {
            $set: {
              "task.$.status": parsedStatus.data.status,
            },
          },
        );
      if (updateStatus.matchedCount === 0) {
        return Response.json(
          {
            message: "وظیفه موردنظر پیدا نشد یا دیگر در دسترس نیست.",
            modifiedCount: true,
          },
          { status: 404, headers: corsHeaders },
        );
      }
      if (updateStatus.modifiedCount === 0) {
        return Response.json(
          {
            message: "وضعیت فعلی وظیفه با وضعیت انتخاب‌ شده یکسان است.",
            modifiedCount: true,
          },
          { status: 200, headers: corsHeaders },
        );
      }
      if (!updateStatus.acknowledged) {
        return Response.json(
          {
            message: "خطا در ویرایش اطلاعات.",
          },
          { status: 500, headers: corsHeaders },
        );
      }
    }

    if (parsedProgress.data.taskProgress !== undefined) {
      const updateProgress = await db
        .collection(process.env.MONGODB_PROJECTS_COLLECTION)
        .updateOne(
          {
            "task._id": new ObjectId(taskId),
          },
          {
            $set: {
              "task.$.taskProgress": parsedProgress.data.taskProgress,
            },
          },
        );
      if (
        updateProgress.modifiedCount === 0 ||
        updateProgress.matchedCount === 0
      ) {
        return Response.json(
          {
            message: "تغییری برای دخیره وجود ندارد.",
            modifiedCount: true,
          },
          { status: 200, headers: corsHeaders },
        );
      }
      if (!updateProgress.acknowledged) {
        return Response.json(
          {
            message: "خطا در ویرایش اطلاعات.",
          },
          { status: 500, headers: corsHeaders },
        );
      }
    }

    return Response.json(
      { message: "ویرایش با موفقیت انجام شد." },

      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log("backend PUT task error:", error);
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