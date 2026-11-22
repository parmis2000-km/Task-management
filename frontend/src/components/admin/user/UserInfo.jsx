// done

import {
  EmailOutlined,
  PersonOutlineRounded,
  PhoneOutlined,
} from "@mui/icons-material";
import { Divider } from "@mui/material";
import { ToPersianDigits } from "../../../utils/toPersianDigits";

export default function UserInfo({ user }) {
  return (
    <section className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">اطلاعات کاربر</h2>

        <p className="mt-1 text-sm text-gray-500">
          اطلاعات عمومی و مشخصات حساب کاربر
        </p>
      </div>

      <Divider />

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Name */}
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <PersonOutlineRounded fontSize="small" />
          </div>

          <div className="min-w-0">
            <p className="text-xs text-gray-400">نام و نام خانوادگی</p>

            <p className="mt-1 truncate text-sm font-medium text-gray-900">
              {user?.firstName} {user?.lastName}
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <PhoneOutlined fontSize="small" />
          </div>

          <div className="min-w-0">
            <p className="text-xs text-gray-400">شماره موبایل</p>

            <p className="mt-1 truncate text-sm font-medium text-gray-900">
              {ToPersianDigits(user?.phone)}
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <EmailOutlined fontSize="small" />
          </div>

          <div className="min-w-0">
            <p className="text-xs text-gray-400">ایمیل</p>

            <p className="mt-1 truncate text-sm font-medium text-gray-900">
              {user?.email}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
