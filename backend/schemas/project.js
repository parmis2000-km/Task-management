import { ObjectId } from "mongodb";
import z, { array, boolean, date, literal, number, object, string } from "zod";

export const createProject = object({
  projectName: string().nonempty("لطفا نام پروژه را وارد نمایید."),
  deadline: date("لطفا مهلت انجام پروژه را تعیین کنید."),
  description: string().optional(),
  members: array(
    string()
      .nonempty("لطفا اعضای پروژه را انتخاب کنید.")
      .refine((value) => ObjectId.isValid(value), "شناسه کاربر معتبر نیست."),
  )
    .nonempty("لطفا اعضای پروژه را انتخاب کنید.")
    .refine(
      (members) => new Set(members).size === members.length,
      "اعضای پروژه نباید تکراری باشند.",
    ),
  task: array(
    object({
      taskTitle: string("لطفا عنوان وظیفه را وارد نمایید.").min(
        1,
        "لطفا عنوان وظیفه را وارد نمایید.",
      ),
      taskPriority: string("لطفا اولویت وظیفه را انتخاب نمایید.").min(
        1,
        "لطفا اولویت وظیفه را انتخاب نمایید.",
      ),
      taskDescription: string().optional(),
       taskProgress: number().default(0),
    showInDashboard: boolean().nullable().default(null),
      status: z.enum(["not_started", "progressing", "completed", "dropped"]),
      assignedUser: object({
        _id: string("لطفا کاربر مسئول را انتخاب نمایید.").nonempty(
          "لطفا کاربر مسئول را انتخاب نمایید.",
        ),
        firstName: string().nonempty(),
        lastName: string().nonempty(),
      }),
    }),
  ).min(1, "پر کردن این بخش الزامیست، حداقل یک وظیفه وارد نمایید."),
}).superRefine((data, ctx) => {
  data.task.forEach((task, index) => {
    const isMember = data.members.includes(task.assignedUser._id);

    if (!isMember) {
      ctx.addIssue({
        code: "custom",
        message: "کاربر مسئول وظیفه باید عضو پروژه باشد.",
        path: ["task"],
      });
    }
  });
});

export const editProject = object({
  projectName: string("لطفا نام پروژه را وارد نمایید.").nonempty(
    "لطفا نام پروژه را وارد نمایید.",
  ),
  deadline: date("لطفا مهلت انجام پروژه را تعیین کنید."),
  description: string().optional(),
  members: array(
    string()
      .nonempty("لطفا اعضای پروژه را انتخاب کنید.")
      .refine((value) => ObjectId.isValid(value), "شناسه کاربر معتبر نیست."),
  )
    .nonempty("لطفا اعضای پروژه را انتخاب کنید.")
    .refine(
      (members) => new Set(members).size === members.length,
      "اعضای پروژه نباید تکراری باشند.",
    ),
  task: array(
    object({
      taskTitle: string("لطفا عنوان وظیفه را وارد نمایید.").min(
        1,
        "لطفا عنوان وظیفه را وارد نمایید.",
      ),
        _id: string().optional(),
      taskPriority: string("لطفا اولویت وظیفه را انتخاب نمایید.").min(
        1,
        "لطفا اولویت وظیفه را انتخاب نمایید.",
      ),
      taskDescription: string().optional(),
        taskProgress: number().optional(),
    showInDashboard: boolean().optional(),
      status: z.enum(["not_started", "progressing", "completed", "dropped"]),
      assignedUser: object({
        _id: string("لطفا کاربر مسئول را انتخاب نمایید.").nonempty(
          "لطفا کاربر مسئول را انتخاب نمایید.",
        ),
        firstName: string().nonempty(),
        lastName: string().nonempty(),
      }),
    }),
  ).min(1, "پر کردن این بخش الزامیست، حداقل یک وظیفه وارد نمایید."),
}).superRefine((data, ctx) => {
  data.task.forEach((task, index) => {
    const isMember = data.members.includes(task.assignedUser._id);

    if (!isMember) {
      ctx.addIssue({
        code: "custom",
        message: "کاربر مسئول وظیفه باید عضو پروژه باشد.",
        path: ["task"],
      });
    }
  });
});
