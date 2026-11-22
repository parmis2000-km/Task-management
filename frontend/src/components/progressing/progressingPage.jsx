
import { Paper, Chip } from "@mui/material";
import {
  Construction,
  Sparkles,
  Code,
  ChevronDown,
  Circle,
  CircleCheck,
} from "lucide-react";


export default function UnderDevelopment({
  description = "در حال تکمیل قابلیت‌های این بخش هستم تا تجربه بهتر و امکانات کاربردی‌تری در اختیارتون بذارم.",
  sectionTitle = "موارد در حال تکمیل",
  items = [],
}) {
  return (
    <section
      dir="rtl"
      className="relative flex min-h-[70vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F5F7FA] px-4 py-10 sm:px-8"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-indigo-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 size-72 rounded-full bg-violet-100/60 blur-3xl" />

      <Paper
        elevation={0}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl! border border-gray-200! bg-white! shadow-sm!"
      >
        <div className="h-1.5 w-full bg-linear-to-l from-indigo-600 via-violet-500 to-indigo-300" />

        <div className="flex flex-col items-center px-5 py-10 text-center sm:px-10 sm:py-12">
          <div className="relative mb-6">
            <div className="flex size-24 items-center justify-center rounded-4xl bg-indigo-50 sm:size-28">
              <Construction className="size-12 text-indigo-600 sm:size-14" />
            </div>

            <div className="absolute -left-3 -top-2 flex size-9 items-center justify-center rounded-xl border border-indigo-100 bg-white shadow-sm">
              <Sparkles className="size-4 text-amber-500" />
            </div>
          </div>

          <Chip
            icon={<span className="size-2 rounded-full bg-amber-500 animate-pulse" />}
            label="در حال توسعه"
            size="small"
            className="mb-5! border border-amber-200! bg-amber-50! font-medium! text-amber-700!"
          />

          <h1 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
            این بخش در حال توسعه است!
          </h1>

          <p className="mt-4 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
            {description}
          </p>

          {items.length > 0 && (
            <details className="group mt-8 w-full max-w-md text-right">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3.5 transition-colors hover:bg-indigo-50 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2 text-sm font-semibold text-indigo-700">
                  <Code size={18} />
                  مشاهده جزئیات توسعه
                </span>

                <ChevronDown className="size-5 text-indigo-600 transition-transform duration-300 group-open:rotate-180" />
              </summary>

              <div className="mt-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4 sm:p-5">
                <p className="mb-4 text-sm font-semibold text-gray-800">
                  {sectionTitle}
                </p>

                <ul className="space-y-4">
                  {items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      {item.completed ? (
                        <CircleCheck
                          size={18}
                          className="mt-0.5 shrink-0 text-emerald-500"
                        />
                      ) : (
                        <Circle
                          size={18}
                          className="mt-0.5 shrink-0 text-amber-500"
                        />
                      )}

                      <span className="text-sm leading-6 text-gray-600">
                        {item.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          )}

          <div className="mt-8 flex items-center gap-2 text-xs text-gray-400">
            <Sparkles size={15} className="text-indigo-400" />
            <span>این بخش به‌زودی تکمیل خواهد شد.</span>
          </div>
        </div>
      </Paper>
    </section>
  );
}
