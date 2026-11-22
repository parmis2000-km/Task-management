import {
  CheckCircleOutlineRounded,
  CloseRounded,
  TaskAltRounded,
  TrendingUpRounded,
} from "@mui/icons-material";

export default function UserPerformance() {
  const performanceData = [
    {
      name: "انجام شده",
      value: 18,
    },
    {
      name: "در حال انجام",
      value: 5,
    },
    {
      name: "دراپ شده",
      value: 3,
    },
  ];

  const totalTasks = performanceData.reduce(
    (total, item) => total + item.value,
    0,
  );

  const completedCount = performanceData.find(
    (item) => item.name === "انجام شده",
  )?.value;

  const inProgressCount = performanceData.find(
    (item) => item.name === "در حال انجام",
  )?.value;

  const droppedCount = performanceData.find(
    (item) => item.name === "دراپ شده",
  )?.value;

  return (
    <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* Total */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">کل وظیفه‌ها</p>

            <p className="mt-2 text-3xl font-bold text-gray-900">
              {totalTasks}
            </p>
          </div>

          <div className="flex size-11 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
            <TaskAltRounded />
          </div>
        </div>
      </div>

      {/* Completed */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">انجام شده</p>

            <p className="mt-2 text-3xl font-bold text-gray-900">
              {completedCount}
            </p>
          </div>

          <div className="flex size-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
            <CheckCircleOutlineRounded />
          </div>
        </div>
      </div>

      {/* In Progress */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">در حال انجام</p>

            <p className="mt-2 text-3xl font-bold text-gray-900">
              {inProgressCount}
            </p>
          </div>

          <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <TrendingUpRounded />
          </div>
        </div>
      </div>

      {/* Dropped */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">دراپ شده</p>

            <p className="mt-2 text-3xl font-bold text-gray-900">
              {droppedCount}
            </p>
          </div>

          <div className="flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <CloseRounded />
          </div>
        </div>
      </div>
    </section>
  );
}
