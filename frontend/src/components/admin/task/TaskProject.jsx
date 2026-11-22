// done

import { ArrowForwardRounded, FolderOutlined } from "@mui/icons-material";
import { Link } from "react-router-dom";

export default function TaskProject({ projectId, data }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">پروژه مربوطه</h2>

        <p className="mt-1 text-sm text-gray-500">
          این وظیفه در کدام پروژه قرار دارد؟
        </p>
      </div>

      <Link
        to={`/admin/projects/${projectId}`}
        className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/40"
      >
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <FolderOutlined />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold text-gray-900">{data?.project}</p>
        </div>

        <ArrowForwardRounded className="text-gray-400" />
      </Link>
    </section>
  );
}
