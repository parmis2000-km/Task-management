// done

import { PersonOutlineRounded } from "@mui/icons-material";

export default function TaskAssignee({ data }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <PersonOutlineRounded className="text-gray-500" />

        <h2 className="font-bold text-gray-900">مسئول وظیفه</h2>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
          {data?.task.assignedUser.firstName.charAt(0)}
        </div>

        <div className="min-w-0">
          <p className="font-medium text-gray-900">
            {data?.task.assignedUser.firstName}{" "}
            {data?.task.assignedUser.lastName}
          </p>

          <p className="mt-1 text-xs text-gray-500">کارمند پروژه</p>
        </div>
      </div>
    </section>
  );
}
