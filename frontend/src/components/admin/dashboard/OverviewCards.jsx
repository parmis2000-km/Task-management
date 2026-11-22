// done

import {
  CheckCircleOutlineRounded,
  FolderOutlined,
  TrendingUpRounded,
  WarningAmberRounded,
} from "@mui/icons-material";

export default function OverviewCards({ data }) {
  const allProjects = data.projectData.length ? data.projectData.length : 0;
  const progressingProjects = data.projectData.filter(
    (status) => status.status === "progressing",
  ).length
    ? data.projectData.filter((status) => status.status === "progressing")
        .length
    : 0;
  const completedProjects = data.projectData.filter(
    (status) => status.status === "completed",
  ).length
    ? data.projectData.filter((status) => status.status === "completed").length
    : 0;
  const droppedProjects = data.projectData.filter(
    (status) => status.status === "dropped",
  ).length
    ? data.projectData.filter((status) => status.status === "dropped").length
    : 0;
  return (
    <>
      {/* Projects */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">کل پروژه‌ها</p>

            <p className="mt-2 text-3xl font-bold text-gray-900">
              {allProjects}
            </p>

            <p className="mt-2 text-xs text-gray-400">پروژه ثبت شده در سیستم</p>
          </div>

          <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <FolderOutlined />
          </div>
        </div>
      </div>

      {/* Completed Projects */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">پروژه‌های تکمیل‌شده</p>

            <p className="mt-2 text-3xl font-bold text-gray-900">
              {completedProjects}
            </p>

            <p className="mt-2 text-xs text-green-600">تکمیل شده</p>
          </div>

          <div className="flex size-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
            <CheckCircleOutlineRounded />
          </div>
        </div>
      </div>

      {/* Active Projects */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">پروژه‌های فعال</p>

            <p className="mt-2 text-3xl font-bold text-gray-900">
              {progressingProjects}
            </p>

            <p className="mt-2 text-xs text-indigo-600">در حال انجام</p>
          </div>

          <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <TrendingUpRounded />
          </div>
        </div>
      </div>

      {/* Dropped Projects */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">پروژه‌های کنسل شده</p>

            <p className="mt-2 text-3xl font-bold text-gray-900">
              {droppedProjects}
            </p>

            <p className="mt-2 text-xs text-red-500">متوقف شده</p>
          </div>

          <div className="flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <WarningAmberRounded />
          </div>
        </div>
      </div>
    </>
   
    
   
  );
}
