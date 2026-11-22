import {
  FolderKanban,
  ListChecks,
  ChartNoAxesCombined,
} from "lucide-react";

const features = [
  {
    title: "مدیریت پروژه‌ها",
    description:
      "پروژه‌ها را در یک فضای مشخص سازمان‌دهی و اطلاعات مربوط به آن‌ها را دنبال کنید.",
    icon: FolderKanban,
  },
  {
    title: "مدیریت وظایف",
    description:
      "وظایف هر پروژه را مشاهده کنید و وضعیت انجام آن‌ها را به‌روزرسانی کنید.",
    icon: ListChecks,
  },
  {
    title: "پیگیری پیشرفت",
    description:
      "روند انجام وظایف و میزان پیشرفت پروژه‌ها را بررسی کنید.",
    icon: ChartNoAxesCombined,
  },
];


export default function FeaturesSection() {
  return (
    <section className="border-t border-gray-100 bg-gray-50 px-5 py-16">
      <div className="mx-auto max-w-5xl">

        <h2 className="mb-10 text-center text-lg font-bold text-gray-800">
          امکانات سامانه
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-gray-100 bg-white p-6 hover:scale-105 hover:shadow-xl transition-all duration-700 cursor-pointer group"
              >
                <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 group-hover:text-indigo-800">
                  <Icon size={23} strokeWidth={1.8} className="opacity-60 group-hover:opacity-100" />
                </div>

                <h3 className="mb-3 text-sm font-semibold text-gray-800 group-hover:text-gray-900">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-gray-500 group-hover:text-gray-800">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
