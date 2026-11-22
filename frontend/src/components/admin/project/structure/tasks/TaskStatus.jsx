// done

import { CircleCheck, CircleDashed, CircleX, LoaderCircle } from "lucide-react";

export default function TaskStatus({t}) {
  return (
    <span
      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-medium h-[31.6px]
    ${
      t.status === "not_started"
        ? "border-gray-200 bg-gray-100 text-gray-600"
        : t.status === "progressing"
          ? "border-blue-200 bg-blue-50 text-blue-600"
          : t.status === "completed"
            ? "border-emerald-200 bg-emerald-50 text-emerald-600"
            : "border-red-200 bg-red-50 text-red-600"
    }`}
    >
      {t.status === "not_started" ? (
        <CircleDashed size={14} />
      ) : t.status === "progressing" ? (
        <LoaderCircle size={14} className="animate-spin" />
      ) : t.status === "completed" ? (
        <CircleCheck size={14} />
      ) : (
        <CircleX size={14} />
      )}

      {t.status === "not_started"
        ? "شروع نشده"
        : t.status === "progressing"
          ? "در حال انجام"
          : t.status === "completed"
            ? "تکمیل شده"
            : "لغو شده"}
    </span>
  );
}
