import z, {  email, object, string } from "zod";

export const userSchema = object({
  firstName: string()
    .trim()
    .min(3, "نام باید حداقل شامل سه کاراکتر باشد")
    .max(50, "نام نباید بیشتر از ۵۰ کاراکتر باشد")
    .optional(),
  lastName: string()
    .trim()
    .min(3, "نام خانوادگی باید شامل حداقل سه حرف باشد.")
    .optional(),
  email: email("ایمیل نا معتبر.").optional(),
  phone: string()
    .regex(/^09\d{9}$/, "شماره موبایل نامعتبر.")
    .optional(),
  userStatus: z.enum(["active", "inactive"]).optional(),

});
