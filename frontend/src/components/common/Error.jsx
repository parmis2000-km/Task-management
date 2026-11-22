// done

import { CircleAlert } from "lucide-react";

export default function Error() {
  return (
    <main
      dir="rtl"
      className="flex min-h-screen w-full items-center justify-center bg-[#F5F7FA]"
    >
      <div className="flex flex-col items-center gap-4">
        <CircleAlert
          size={40}
          className="text-red-500"
        />

        <p className="text-sm text-gray-500">
          خطایی رخ داده است. لطفاً دوباره تلاش کنید.
        </p>
      </div>
    </main>
  );
}