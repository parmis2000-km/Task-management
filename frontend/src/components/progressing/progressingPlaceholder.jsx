
import { Construction } from "lucide-react";

export default function DevelopmentPlaceholder({ title = "این بخش در حال توسعه است" }) {
  return (
    <div
      dir="rtl"
      className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-300 bg-gray-50/70 px-4 py-6 text-center"
    >
      <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500">
        <Construction size={22} />
      </div>

      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-600">
        در حال توسعه
      </span>
    </div>
  );
}
