import { Link } from "react-router-dom";
import { CircleAlert, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="w-full flex min-h-screen items-center justify-center bg-[#F5F7FA] px-4"
    >
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <CircleAlert size={32} />
        </div>

        <p className="text-7xl font-bold tracking-tight text-gray-900">
          404
        </p>

        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          صفحه مورد نظر پیدا نشد
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          آدرسی که وارد کرده‌اید وجود ندارد یا ممکن است حذف شده باشد.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <ArrowRight size={18} />
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </main>
  );
}

