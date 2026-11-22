// done

import { ArrowForwardRounded } from "@mui/icons-material";
import { Link } from "react-router-dom";

export default function TaskHeader({projectId , data}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <Link
        to={`/admin/projects/${projectId}`}
        className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
        aria-label="بازگشت به پروژه"
      >
        <ArrowForwardRounded />
      </Link>

      <div>
        <p className="text-sm text-gray-500">جزئیات وظیفه</p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900">
          {data?.task.taskTitle}
        </h1>
      </div>
    </div>
  );
}
