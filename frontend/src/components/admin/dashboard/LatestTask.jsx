import { ArrowBackRounded, TaskAltRounded } from "@mui/icons-material";
import { Button, Divider } from "@mui/material";

export default function LatestTask({latestTask}) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between p-5 sm:p-6">
        <div>
          <p className="text-xs text-gray-400">آخرین وظیفه</p>

          <h2 className="mt-1 text-lg font-bold text-gray-900">
            {latestTask.title}
          </h2>
        </div>

        <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <TaskAltRounded />
        </div>
      </div>

      <Divider />

      <div className="p-5 sm:p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-gray-500">پروژه</span>

            <span className="text-sm font-medium text-gray-900">
              {latestTask.project}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-gray-500">مسئول</span>

            <span className="text-sm font-medium text-gray-900">
              {latestTask.assignee}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-gray-500">ددلاین</span>

            <span className="text-sm font-medium text-gray-900">
              {latestTask.deadline}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-gray-500">اولویت</span>

            <span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600">
              {latestTask.priority}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-gray-500">وضعیت</span>

            <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700">
              {latestTask.status}
            </span>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <Button
            variant="outlined"
            endIcon={<ArrowBackRounded />}
            className="!rounded-xl"
          >
            مشاهده وظیفه
          </Button>
        </div>
      </div>
    </article>
  );
}
