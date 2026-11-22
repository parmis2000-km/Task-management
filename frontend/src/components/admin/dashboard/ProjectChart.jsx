import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export default function ProjectChart({projectStats , data}) {
    const allProjects = data.projectData.length ? data.projectData.length : 0;
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">وضعیت پروژه‌ها</h2>

        <p className="mt-1 text-sm text-gray-500">
          وضعیت کلی پروژه‌های ثبت‌شده
        </p>
      </div>

      <div className="relative h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={projectStats}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={70}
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
            {allProjects}
          </span>

          <span className="mt-1 text-xs text-gray-500">پروژه</span>
        </div>
      </div>

      <div className="mt-3 space-y-3">
        {projectStats.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={`size-3 rounded-full ${
                  index === 0
                    ? "bg-green-500"
                    : index === 1
                      ? "bg-indigo-600"
                      : "bg-red-500"
                }`}
              />

              <span className="text-sm text-gray-600">{item.name}</span>
            </div>

            <span className="text-sm font-semibold text-gray-900">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
