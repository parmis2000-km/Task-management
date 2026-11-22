// done

import { FlagOutlined } from "@mui/icons-material";

export default function TaskPriority({ data }) {
  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <FlagOutlined fontSize="small" />
        اولویت
      </div>

      <div className="mt-3">
        <span
          className={`inline-flex rounded-full px-3 py-1.5 text-sm font-medium ${
            data?.task.taskPriority === "high"
              ? "bg-red-50 text-red-600"
              : data?.task.taskPriority === "medium"
                ? "bg-amber-50 text-amber-600"
                : data?.task.taskPriority === "low"
                  ? "bg-green-50 text-green-600"
                  : "bg-gray-100 text-gray-600"
          }`}
        >
          {data?.task.taskPriority === "high"
            ? "زیاد"
            : data?.task.taskPriority === "medium"
              ? "متوسط"
              : data?.task.taskPriority === "low"
                ? "کم"
                : "نامشخص"}
        </span>
      </div>
    </div>
  );
}
