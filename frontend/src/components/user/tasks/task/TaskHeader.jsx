// done

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function TaskHeader({ project, oneTask }) {
  return (
    <div className="mb-6">
      <Link
        to="/user/tasks"
        className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-indigo-600"
      >
        <ArrowRight size={17} />
        بازگشت به لیست وظایف
      </Link>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {oneTask?.taskTitle}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            پروژه: {project[0]?.projectName}
          </p>
        </div>

        <span
          className={`inline-flex w-fit rounded-full px-3 py-1.5 text-xs font-medium ${
            oneTask?.status === "not_started"
              ? "bg-gray-100 text-gray-600"
              : oneTask?.status === "progressing"
                ? "bg-amber-50 text-amber-600"
                : oneTask?.status === "completed"
                  ? "bg-green-50 text-green-600"
                  : "bg-red-50 text-red-600"
          }`}
        >
          {oneTask?.status === "not_started"
            ? "شروع نشده"
            : oneTask?.status === "progressing"
              ? "در حال انجام"
              : oneTask?.status === "completed"
                ? "تکمیل شده"
                : oneTask?.status === "dropped"
                  ? "لغو شده"
                  : "نامشخص"}
        </span>
      </div>
    </div>
  );
}
