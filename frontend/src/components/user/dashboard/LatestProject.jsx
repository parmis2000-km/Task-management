// done

import {
  CheckCircle2,
  Clock3,
  FolderKanban,
  LayoutDashboard,
  LoaderCircle,
  XCircle,
} from "lucide-react";
import { formatPersianDate } from "../../../utils/toPersianDate";

export default function LatestProject({ latestProject }) {
  return (
    <section className="mb-6">
      <div className="mb-4 flex items-center gap-2">
        <FolderKanban size={20} className="text-indigo-600" />

        <h2 className="font-bold text-gray-900">آخرین پروژه</h2>
      </div>

      {latestProject && latestProject.task.length > 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                {latestProject?.projectName}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <span>
                  ددلاین: {formatPersianDate(latestProject?.deadline)}
                </span>

                <span className="flex items-center gap-1.5">
                  {latestProject?.task?.[0]?.status === "not_started" && (
                    <>
                      <Clock3 size={16} className="text-gray-400" />
                      شروع نشده
                    </>
                  )}

                  {latestProject?.task?.[0]?.status === "progressing" && (
                    <>
                      <LoaderCircle size={16} className="text-amber-500" />
                      در حال انجام
                    </>
                  )}

                  {latestProject?.task?.[0]?.status === "completed" && (
                    <>
                      <CheckCircle2 size={16} className="text-emerald-500" />
                      تکمیل شده
                    </>
                  )}

                  {latestProject?.task?.[0]?.status === "dropped" && (
                    <>
                      <XCircle size={16} className="text-red-500" />
                      لغو شده
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="w-full max-w-md">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-gray-500">وظیفه فعلی</span>

                <span className="font-semibold text-gray-700">
                  {latestProject?.task[0].taskProgress}٪
                </span>
              </div>

              <p className="mb-3 text-sm font-medium text-gray-800">
                {latestProject?.task[0].taskTitle}
              </p>

              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-indigo-600"
                  style={{
                    width: `${latestProject?.task[0].taskProgress}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-indigo-200 bg-white px-5 py-10 text-center shadow-sm">
          <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-indigo-50">
            <LayoutDashboard size={25} className="text-indigo-500" />
          </div>

          <h3 className="font-semibold text-gray-800">
            هنوز وظیفه‌ای انتخاب نشده!
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            وظیفه‌ای برای نمایش در صفحه اصلی انتخاب نشده است.
          </p>
        </div>
      )}
    </section>
  );
}
