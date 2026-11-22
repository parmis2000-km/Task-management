import { verifyUser } from "@/lib/userVerify";
import { corsHeaders } from "@/lib/corsHeaders";
import { verifyJwt } from "@/lib/jwt";
import mongo from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { cookies } from "next/headers";
import {
  OneTaskSchema,
  TaskProgressSchema,
  TaskStatusSchema,
} from "@/schemas/oneTaskSchema";

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function GET(request, { params }) {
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
    const { taskId } = await params;

    if (!ObjectId.isValid(taskId)) {
      return Response.json(
        { message: "شناسه وظیفه معتبر نیست." },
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
            projectName: 1,
            deadline: 1,

            status: 1,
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

    return Response.json(
      { relatedProject: task },

      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    return Response.json(
      { message: "خطا در دریافت اطلاعات" },

      { status: 500, headers: corsHeaders },
    );
  }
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
      console.log("parsedStatus.error:", parsedStatus.error);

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
                  $eq: ["$$task._id", new ObjectId(taskId)],
                  $eq: ["$$task.showInDashboard", true],
                },
              },
            },
          },
        },
      ])
      .toArray();

    const showInDashboardCurrentTask = await db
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

    console.log(
      "bc showInDashboardTask:",
      showInDashboardTask[0].task[0].showInDashboard,
    );
    console.log(
      "bc showInDashboardCurrentTask:",
      showInDashboardCurrentTask[0].task[0].showInDashboard,
    );

    if (
      showInDashboardTask[0].task[0].showInDashboard &&
      showInDashboardCurrentTask[0].task[0].showInDashboard !==
        showInDashboardTask[0].task[0].showInDashboard
    ) {
      return Response.json(
        {
          message:
            "شما در حال حاضر یک وظیفه برای نمایش در داشبورد دارید. ابتدا نمایش وظیفه قبلی را غیرفعال کنید، سپس می‌توانید این وظیفه را به داشبورد اضافه کنید.",
        },
        { status: 409, headers: corsHeaders },
      );
    }

    if (
      (parsedStatus.data.showInDashboard !== undefined &&
        showInDashboardTask[0].task[0].showInDashboard !== true) ||
      parsedStatus.data.status !== undefined
    ) {
      const updateStatus = await db
        .collection(process.env.MONGODB_PROJECTS_COLLECTION)
        .updateOne(
          {
            "task._id": new ObjectId(taskId),
          },
          {
            $set: {
              "task.$.status": parsedStatus.data.status,
              "task.$.showInDashboard": parsedStatus.data.showInDashboard,
            },
          },
        );
      if (updateStatus.matchedCount === 0) {
        console.log("updateStatus:", updateStatus);
        return Response.json(
          {
            message: "وظیفه موردنظر پیدا نشد یا دیگر در دسترس نیست.",
            modifiedCount: true,
          },
          { status: 404, headers: corsHeaders },
        );
      }
      if (updateStatus.modifiedCount === 0) {
        console.log("updateStatus:", updateStatus);

        return Response.json(
          {
            message: "تغییر برای ذخیره وجود ندارد.",
            modifiedCount: true,
          },
          { status: 200, headers: corsHeaders },
        );
      }
      if (!updateStatus.acknowledged) {
        console.log("updateStatus:", updateStatus);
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

export async function POST(request, { params }) {
  const authError = await verifyUser();

  if (authError) {
    return authError;
  }

  try {
    const { taskNote } = await request.json();
    console.log("req:", taskNote);

    const { taskId } = await params;

    if (!ObjectId.isValid(taskId)) {
      return Response.json(
        { message: "شناسه وظیفه معتبر نیست." },
        { status: 400, headers: corsHeaders },
      );
    }

    console.log("params:", taskId);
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

    if (
      !user.note ||
      user.note.length === 0 ||
      !user.note.some((h) => h.taskId.toString() === taskId)
    ) {
      const saveNote = await db
        .collection(process.env.MONGODB_USERS_COLLECTION)
        .updateOne(
          { _id: new ObjectId(userId) },
          {
            $push: {
              note: {
                taskId: new ObjectId(taskId),
                taskNote: taskNote,
              },
            },
          },
        );

      if (saveNote.modifiedCount === 0) {
        return Response.json(
          {
            message: "تغییری برای ذخیره وجود ندارد.",
            modifiedCount: true,
          },
          { status: 200, headers: corsHeaders },
        );
      }
      if (!saveNote.acknowledged || saveNote.matchedCount === 0) {
        return Response.json(
          {
            message: "خطا در ویرایش اطلاعات.",
          },
          { status: 500, headers: corsHeaders },
        );
      }

      return Response.json(
        { message: "یادداشت با موفقیت ذخیره شد." },

        { status: 200, headers: corsHeaders },
      );
    }

    const saveNote = await db
      .collection(process.env.MONGODB_USERS_COLLECTION)
      .updateOne(
        {
          _id: new ObjectId(userId),
          "note.taskId": new ObjectId(taskId),
        },
        {
          $set: {
            "note.$.taskNote": taskNote,
          },
        },
      );

    if (saveNote.modifiedCount === 0) {
      return Response.json(
        {
          message: "تغییری برای ذخیره وجود ندارد.",
          modifiedCount: true,
        },
        { status: 200, headers: corsHeaders },
      );
    }
    if (!saveNote.acknowledged || saveNote.matchedCount === 0) {
      return Response.json(
        {
          message: "خطا در ویرایش اطلاعات.",
        },
        { status: 500, headers: corsHeaders },
      );
    }

    return Response.json(
      { message: "یادداشت با موفقیت ذخیره شد." },

      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.log("backend task note error:", error);
    return Response.json(
      { message: "خطا در ویرایش اطلاعات" },
      { status: 500, headers: corsHeaders },
    );
  }
}
