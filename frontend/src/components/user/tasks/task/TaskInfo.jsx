// done

import { formatPersianDate } from "../../../../utils/toPersianDate";

export default function TaskInfo({ oneTask , project}) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-5 border-b border-gray-100 pb-4 font-bold text-gray-900">
        اطلاعات وظیفه
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-gray-50 p-4">
          <p className="text-xs font-medium text-gray-400">اولویت</p>

          <p
            className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-medium ${
              oneTask?.taskPriority === "high"
                ? "bg-red-50 text-red-600"
                : oneTask?.taskPriority === "medium"
                  ? "bg-amber-50 text-amber-600"
                  : "bg-green-50 text-green-600"
            }`}
          >
            {oneTask?.taskPriority === "high"
              ? "زیاد"
              : oneTask?.taskPriority === "medium"
                ? "متوسط"
                : "کم"}
          </p>
        </div>

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="text-xs font-medium text-gray-400">ددلاین پروژه</p>

          <p className="mt-2 text-sm font-semibold text-gray-700">
            {formatPersianDate(project[0]?.deadline)}
          </p>
        </div>
      </div>
    </section>
  );
}
