// done

import { Link, useNavigate } from "react-router-dom";
import { Loader, UserPlus } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useState } from "react";
import { flattenError, ZodError } from "zod";
import Loading from "../common/Loading";
import { signUp } from "../../services/authService";

export default function SignUpForm() {
  const queryClient = useQueryClient();
 
  const navigate = useNavigate();
   const [zod, setZod] = useState({});
  

  const { mutate, isPending } = useMutation({
    mutationKey: ["signUp"],
    mutationFn: (formData) => signUp(formData , setZod),
    onSuccess: (data) => {
      navigate("/sign-in");
      toast.success(data.message);
      queryClient.invalidateQueries({
      queryKey: ["users"],
    });
    },
    onError: (error) => {
      if (error instanceof ZodError) {
        const errors = [];
        for (const key in flattenError(error).fieldErrors) {
          errors.push(...flattenError(error).fieldErrors[key]);
        }
        setZod(errors);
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
      className="w-full flex min-h-screen items-center justify-center bg-[#F5F7FA] px-4 "
    >
      <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-8 shadow-sm mt-20 mb-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <UserPlus size={24} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            ایجاد حساب کاربری
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            اطلاعات خود را برای ایجاد حساب وارد کنید
          </p>
        </div>

        <form action={mutate} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="firstName"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                نام
              </label>

              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="نام"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              {zod?.firstName?.[0] && (
                <p className="text-red-500 text-sm mt-2">{zod.firstName[0]}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                نام خانوادگی
              </label>

              <input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="نام خانوادگی"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              {zod?.lastName?.[0] && (
                <p className="text-red-500 text-sm mt-2">{zod.lastName[0]}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              ایمیل
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="example@email.com"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            {zod?.email?.[0] && (
              <p className="text-red-500 text-sm mt-2">{zod.email[0]}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              شماره موبایل
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              placeholder="09123456789"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            {zod?.phone?.[0] && (
              <p className="text-red-500 text-sm mt-2">{zod.phone[0]}</p>
            )}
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
              placeholder="حداقل ۶ کاراکتر"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            {zod?.password?.[0] &&
              zod.password.map((z, i) => {
                return (
                  <p key={i} className="text-red-500 text-sm mt-2">
                    {z}
                  </p>
                );
              })}
          </div>

          <button
            disabled={isPending}
            type="submit"
            className="w-full cursor-pointer flex justify-center items-center rounded-xl bg-indigo-600 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            {isPending ? (
              <Loader size={20} className="animate-spin" />
            ) : (
              "ثبت نام"
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          قبلاً حساب ساخته‌اید؟{" "}
          <Link
            to="/sign-in"
            className="font-medium cursor-pointer text-indigo-600 hover:text-indigo-700"
          >
            وارد شوید
          </Link>
        </p>
      </div>
    </main>
  );
}
