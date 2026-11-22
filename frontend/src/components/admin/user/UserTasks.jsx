import {
  CalendarMonthOutlined,
  CheckCircleOutlineRounded,
  FolderOutlined,
  TaskAltRounded,
} from "@mui/icons-material";

export default function UserTasks() {
  const completedTasks = [
    {
      id: 1,
      title: "طراحی صفحه ورود",
      project: "وب‌سایت فروشگاهی",
    },
    {
      id: 2,
      title: "پیاده‌سازی صفحه محصولات",
      project: "وب‌سایت فروشگاهی",
    },
    {
      id: 3,
      title: "ساخت کامپوننت Header",
      project: "داشبورد مدیریت",
    },
    {
      id: 4,
      title: "طراحی صفحه پروفایل",
      project: "داشبورد مدیریت",
    },
  ];

  const currentTasks = [
    {
      id: 5,
      title: "پیاده‌سازی صفحه پرداخت",
      project: "وب‌سایت فروشگاهی",
      deadline: "۲۵ شهریور ۱۴۰۵",
      priority: "بالا",
    },
    {
      id: 6,
      title: "ساخت نمودار عملکرد",
      project: "داشبورد مدیریت",
      deadline: "۲۸ شهریور ۱۴۰۵",
      priority: "متوسط",
    },
    {
      id: 7,
      title: "بررسی نسخه موبایل",
      project: "اپلیکیشن مدیریت",
      deadline: "۳۰ شهریور ۱۴۰۵",
      priority: "پایین",
    },
  ];

  return (
    <section className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
      {/* Completed Tasks */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 p-5 sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              وظیفه‌های انجام‌شده
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              نمونه‌ای از وظیفه‌های موفق این کاربر
            </p>
          </div>

          <div className="flex size-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
            <CheckCircleOutlineRounded />
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {completedTasks.map((task) => (
            <div
              key={task.id}
              className="p-5 transition-colors hover:bg-gray-50"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                  <CheckCircleOutlineRounded fontSize="small" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-medium text-gray-900">{task.title}</h3>

                  <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                    <FolderOutlined fontSize="inherit" />
                    <span>{task.project}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current Tasks */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 p-5 sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">وظیفه‌های فعلی</h2>

            <p className="mt-1 text-sm text-gray-500">
              وظیفه‌هایی که در حال حاضر به عهده کاربر هستند
            </p>
          </div>

          <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <TaskAltRounded />
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {currentTasks.map((task) => (
            <div
              key={task.id}
              className="p-5 transition-colors hover:bg-gray-50"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-medium text-gray-900">{task.title}</h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <FolderOutlined fontSize="inherit" />
                      {task.project}
                    </span>

                    <span className="flex items-center gap-1">
                      <CalendarMonthOutlined fontSize="inherit" />
                      {task.deadline}
                    </span>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${
                    task.priority === "بالا"
                      ? "bg-red-50 text-red-600"
                      : task.priority === "متوسط"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {task.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
