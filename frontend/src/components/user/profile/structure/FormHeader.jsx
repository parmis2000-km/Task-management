// done

import { UserRound } from "lucide-react";

export default function FormHeader() {
  return (
    <div className="border-b border-gray-100 p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <UserRound size={20} className="text-indigo-600" />

        <h2 className="font-bold text-gray-900">اطلاعات شخصی</h2>
      </div>
    </div>
  );
}
