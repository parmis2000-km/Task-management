// done

import { CheckCircleOutlineRounded } from "@mui/icons-material";

export default function TaskStatus({data}) {
  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <CheckCircleOutlineRounded fontSize="small" />
        وضعیت
      </div>

      <div className="mt-3">
        <span
          className={`inline-flex rounded-full px-3 py-1.5 text-sm font-medium ${
            data?.task.status === "not_started"
              ? "bg-gray-100 text-gray-600"
              : data?.task.status === "progressing"
                ? "bg-indigo-50 text-indigo-600"
                : data?.task.status === "completed"
                  ? "bg-green-50 text-green-600"
                  : data?.task.status === "dropped"
                    ? "bg-red-50 text-red-600"
                    : "bg-gray-100 text-gray-600"
          }`}
        >
          {data?.task.status === "not_started"
            ? "شروع نشده"
            : data?.task.status === "progressing"
              ? "در حال انجام"
              : data?.task.status === "completed"
                ? "تکمیل شده"
                : data?.task.status === "dropped"
                  ? "لغو شده"
                  : "نامشخص"}
        </span>
      </div>
    </div>
  );
}
