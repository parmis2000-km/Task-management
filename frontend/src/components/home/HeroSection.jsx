import { Link } from "react-router-dom";
import { LayoutDashboard, LogIn } from "lucide-react";


export default function HeroSection() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-5xl flex-col items-center justify-center px-5 pt-20 text-center">

      <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <LayoutDashboard size={34} strokeWidth={1.7} />
      </div>

      <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
        سیستم مدیریت وظایف
      </h1>

      <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base">
        یک فضای یکپارچه برای سازمان‌دهی پروژه‌ها، مدیریت وظایف
        و پیگیری روند انجام کارها.
      </p>

      <Link
        to="/sign-in"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
      >
        <LogIn size={18} />
        ورود به حساب کاربری
      </Link>

    </section>
  );
}
