// done

import { ArrowForwardRounded } from "@mui/icons-material";
import { Link } from "react-router-dom";

export default function UserHeader({user}) {
  return (
    <div className="mb-6">
      <Link
        to="/admin/users"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-indigo-600"
      >
        <ArrowForwardRounded fontSize="small" />
        بازگشت به کاربران
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-xl font-bold text-indigo-700">
            {user?.firstName[0]}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900">
                {user?.firstName} {user?.lastName}
              </h1>

              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                {user?.status}
              </span>
            </div>

            <p className="mt-1 text-sm text-gray-500">
              نمای کلی عملکرد و وضعیت کاربر
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
