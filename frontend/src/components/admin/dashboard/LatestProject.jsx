import { ArrowBackRounded, CalendarMonthOutlined, MoreVertRounded } from "@mui/icons-material";
import { Button, Divider, IconButton } from "@mui/material";

export default function LatestProject({latestProject}) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between p-5 sm:p-6">
        <div>
          <p className="text-xs text-gray-400">آخرین پروژه</p>

          <h2 className="mt-1 text-lg font-bold text-gray-900">
            {latestProject.name}
          </h2>
        </div>

        <IconButton aria-label="گزینه‌های پروژه" className="!text-gray-500">
          <MoreVertRounded />
        </IconButton>
      </div>

      <Divider />

      <div className="p-5 sm:p-6">
        <p className="text-sm leading-6 text-gray-500">
          {latestProject.description}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-xs text-gray-400">تعداد وظیفه‌ها</p>

            <p className="mt-1 text-lg font-bold text-gray-900">
              {latestProject.tasks}
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-xs text-gray-400">انجام شده</p>

            <p className="mt-1 text-lg font-bold text-gray-900">
              {latestProject.completedTasks}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <CalendarMonthOutlined fontSize="small" />
            {latestProject.deadline}
          </span>

          <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700">
            {latestProject.status}
          </span>
        </div>

        <div className="mt-5 flex justify-end">
          <Button
            variant="outlined"
            endIcon={<ArrowBackRounded />}
            className="!rounded-xl"
          >
            مشاهده پروژه
          </Button>
        </div>
      </div>
    </article>
  );
}
