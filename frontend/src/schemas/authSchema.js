import { email, object, string } from "zod";

export const SignUpSchema = object({
  firstName: string()
    .trim()
    .min(3, "نام باید حداقل شامل سه کاراکتر باشد")
    .max(50, "نام نباید بیشتر از ۵۰ کاراکتر باشد")
    .nonempty("لطفا نام خود را وارد نمایید."),
  lastName: string()
    .trim()
    .min(3, "نام خانوادگی باید شامل حداقل سه حرف باشد.")
    .nonempty("لطفا نام خانوادگی خود را وارد نمایید."),
  email: email("ایمیل نا معتبر.").nonempty("لطفا ایمیل خود را وارد نمایید."),
  phone: string().regex(/^09\d{9}$/, "شماره موبایل نامعتبر.")
    .nonempty("لطفا موبایل خود را وارد نمایید."),
  password:  string()
  .min(1, "لطفا گذرواژه انتخابی خود را وارد نمایید.")
  .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
  .max(100, "رمز عبور نباید بیشتر از ۱۰۰ کاراکتر باشد"),
});



export const SignInSchema = object({
  phone: string().regex(/^09\d{9}$/, "شماره موبایل نامعتبر.").nonempty("لطفا شماره موبایل خود را وارد نمایید."),
  password: string().nonempty("لطفا گذزواژه خود را وارد نمایید.")
})
