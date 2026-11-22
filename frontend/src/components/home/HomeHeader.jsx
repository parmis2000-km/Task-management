// done

import { LayoutDashboard } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomeHeader() {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-3 shadow-sm">
      <Link to="/" className="flex items-center gap-2 font-bold text-gray-800">
        <LayoutDashboard size={23} className="text-indigo-600" />
        <span>سیستم مدیریت وظایف و پروژه ها</span>
      </Link>

      <nav className="flex items-center gap-3">
        <Link
          to="/sign-in"
          className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
        >
          ورود
        </Link>

        <Link
          to="/sign-up"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          ثبت‌ نام
        </Link>
      </nav>
    </header>
  );
}
