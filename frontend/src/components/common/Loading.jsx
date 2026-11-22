// done

import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#F5F7FA] w-full"
    >
      <div className="flex flex-col items-center gap-4">
        <LoaderCircle
          size={40}
          className="animate-spin text-indigo-600"
        />

        <p className="text-sm text-gray-500">
          در حال بارگذاری...
        </p>
      </div>
    </main>
  );
}

