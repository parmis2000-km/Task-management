// done

export default function TaskAssigneeData({t}) {
  return (
    <div className="min-w-0">
      <h3 className="truncate text-sm font-semibold text-gray-800">
        {t.taskTitle}
      </h3>

      <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-gray-500">
        <span className="shrink-0">مسئول:</span>

        <span className="truncate font-medium text-gray-700">
          {t.assignedUser?.firstName} {t.assignedUser?.lastName}
        </span>
      </div>

      <div className="mt-1 flex items-center gap-1.5 text-xs">
        <span className="shrink-0 text-gray-500">اولویت:</span>

        <span
          className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold sm:text-xs ${
            t.taskPriority === "high"
              ? "bg-red-50 text-red-600"
              : t.taskPriority === "medium"
                ? "bg-amber-50 text-amber-600"
                : "bg-emerald-50 text-emerald-600"
          }`}
        >
          {t.taskPriority === "high"
            ? "بالا"
            : t.taskPriority === "medium"
              ? "متوسط"
              : "کم"}
        </span>
      </div>
    </div>
  );
}
