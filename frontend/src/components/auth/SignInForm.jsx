// done

import { Link, useNavigate } from "react-router-dom";
import { flattenError, z, ZodError } from "zod";
import { Loader, LogIn } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "react-toastify";
import Loading from "../common/Loading";
import { signIn } from "../../services/authService";

export default function SignInForm() {
  const [zod, setZod] = useState({});
  const navigate = useNavigate();
  const { mutate, isPending } = useMutation({
    mutationKey: ["signIn"],
    mutationFn: (formData) => signIn(formData, setZod),
    onSuccess: (data) => {
      if (data.role === "admin") {
        navigate("/admin");
        toast.success(data.message);
      }
      if (data.role === "user") {
        navigate("/user");
        toast.success(data.message);
      }
    },
    onError: (error) => {
      if (error instanceof ZodError) {
        const errors = [];

        for (const key in flattenError(error).fieldErrors) {
          errors.push(...flattenError(error).fieldErrors[key]);
        }
        setZod(errors);
        return;
      }

      toast.error(error.message);
    },
  });

  if (isPending) {
    return <Loading />;
  }

  return (
    <main
      dir="rtl"
      className="w-full flex min-h-screen items-center justify-center bg-[#F5F7FA] px-4"
    >
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <LogIn size={24} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">ورود به حساب</h1>

          <p className="mt-2 text-sm text-gray-500">
            برای ورود اطلاعات حساب خود را وارد کنید
          </p>
        </div>

        <form action={mutate} className="space-y-5">
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              اطلاعات ورود
            </label>

            <input
              id="phone"
              name="phone"
              type="text"
              placeholder="شماره موبایل"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              رمز عبور
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="رمز عبور"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          {zod && zod.length > 0 && (
            <div className="flex justify-start items-center flex-wrap gap-1.5">
              {zod.map((z, i) => {
                return (
                  <p key={i} className="text-red-500 text-sm ">
                    {z}
                  </p>
                );
              })}
            </div>
          )}

          <button
            disabled={isPending}
            type="submit"
            className="w-full cursor-pointer flex justify-center items-center rounded-xl bg-indigo-600 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            {isPending ? <Loader className="animate-spin" size={20} /> : "ورود"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          حساب کاربری ندارید؟{" "}
          <Link
            to="/sign-up"
            className="font-medium cursor-pointer text-indigo-600 hover:text-indigo-700"
          >
            ثبت نام کنید
          </Link>
        </p>
      </div>
    </main>
  );
}
