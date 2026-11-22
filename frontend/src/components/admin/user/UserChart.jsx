import { TrendingUpRounded } from "@mui/icons-material";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export default function UserChart() {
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

  const completionPercentage = Math.round((completedCount / totalTasks) * 100);
  return (
    <section className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Chart */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900">عملکرد کاربر</h2>

          <p className="mt-1 text-sm text-gray-500">
            وضعیت کلی وظیفه‌های انجام‌شده توسط کاربر
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
          <div className="relative h-64 w-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={performanceData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={75}
                  outerRadius={100}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  <Cell fill="#22c55e" />
                  <Cell fill="#4F46E5" />
                  <Cell fill="#ef4444" />
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-gray-900">
                {completionPercentage}%
              </span>

              <span className="mt-1 text-xs text-gray-500">موفقیت</span>
            </div>
          </div>

          <div className="w-full max-w-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-green-500" />
                <span className="text-sm text-gray-600">انجام شده</span>
              </div>

              <span className="font-semibold text-gray-900">
                {completedCount}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-indigo-600" />
                <span className="text-sm text-gray-600">در حال انجام</span>
              </div>

              <span className="font-semibold text-gray-900">
                {inProgressCount}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-red-500" />
                <span className="text-sm text-gray-600">دراپ شده</span>
              </div>

              <span className="font-semibold text-gray-900">
                {droppedCount}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900">خلاصه عملکرد</h2>

          <p className="mt-1 text-sm text-gray-500">وضعیت فعلی فعالیت کاربر</p>
        </div>

        <div className="space-y-5">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-gray-500">نرخ انجام موفق</span>

              <span className="text-sm font-semibold text-gray-900">
                {completionPercentage}%
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-green-500"
                style={{
                  width: `${completionPercentage}%`,
                }}
              />
            </div>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm">
                <TrendingUpRounded fontSize="small" />
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-900">
                  فعالیت فعلی
                </p>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  این کاربر در حال حاضر روی {inProgressCount} وظیفه فعال کار
                  می‌کند.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
