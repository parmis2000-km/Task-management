// done

import { X } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { ToPersianDigits } from "../../../utils/toPersianDigits";


export default function TaskChart({ progress, status }) {
  const isCompleted = status === "completed";
  const isDropped = status === "dropped";

  const progressData = [
    {
      name: "پیشرفت",
      value: isCompleted ? 100 : isDropped ? 0 : progress,
    },
    {
      name: "باقی‌مانده",
      value: isCompleted ? 0 : isDropped ? 100 : 100 - progress,
    },
  ];

  const chartColor = isCompleted
    ? "#16A34A"
    : status === "progressing"
      ? "#6366F1"
      : "#CBD5E1";

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900">
          پیشرفت وظیفه
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          میزان پیشرفت ثبت‌شده توسط کارمند
        </p>
      </div>

    {progress !== undefined  ? <>
      <div className="relative mx-auto h-52 w-full max-w-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={progressData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={82}
              startAngle={90}
              endAngle={-270}
              paddingAngle={0}
              stroke="none"
            >
              <Cell fill={chartColor} />
              <Cell fill="#F1F5F9" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {isDropped ? (
            <>
              <X size={28} className="text-gray-400" />
              <span className="mt-2 text-xs text-gray-500">
                لغو شده
              </span>
            </>
          ) : (
            <>
              <span
                className={`text-3xl font-bold ${
                  isCompleted ? "text-green-600" : "text-gray-900"
                }`}
              >
                {ToPersianDigits(isCompleted ? 100 : progress)}٪
              </span>

              <span className="mt-1 text-xs text-gray-500">
                {isCompleted
                  ? "تکمیل شده"
                  : status === "progressing"
                    ? "در حال انجام"
                    : "شروع نشده"}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="mt-3 text-center">
        <p className="text-sm text-gray-500">
          پیشرفت توسط کارمند به‌روزرسانی می‌شود.
        </p>
      </div>
    </> : <p className="text-sm text-gray-500">
  هنوز فعالیتی برای این وظیفه ثبت نشده است.
</p>}
    </section>
  );
}

