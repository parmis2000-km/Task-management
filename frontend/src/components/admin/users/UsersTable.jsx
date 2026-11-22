// done

import { VisibilityOutlined } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ToPersianDigits } from "../../../utils/toPersianDigits";
import { useEffect, useState } from "react";
import { getUsers } from "../../../services/users";
import { toast } from "react-toastify";
import DeleteUserBtn from "./DeleteUserBtn";

export default function UsersTable() {
  const [number, setNumber] = useState();
  const navigate = useNavigate();
  const { data, isError, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  useEffect(() => {
    if (data) {
      setNumber(data.usersList.length);
    }
    if (isError) {
      toast.error(error.message);
      navigate(data.redirectTo);
    }
  }, [data, isError, error]);
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Table Header */}
      <div className="flex flex-col gap-2 border-b border-gray-200 p-5 sm:p-6">
        <h2 className="text-lg font-bold text-gray-900">لیست کاربران</h2>

        <p className="text-sm text-gray-500">
          اطلاعات کاربران ثبت‌شده در سیستم
        </p>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-190 text-right">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-5 py-4 text-sm font-semibold text-gray-600">
                نام و نام خانوادگی
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-gray-600">
                شماره موبایل
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-gray-600">
                ایمیل
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-gray-600">
                وضعیت
              </th>

              <th className="px-5 py-4 text-sm font-semibold text-gray-600">
                عملیات
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {data && data.usersList.length > 0 ? (
              data.usersList.map((u) => {
                return (
                  <tr
                    key={u._id.toString()}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
                          {u.firstName?.charAt(0)}
                        </div>

                        <div>
                          <p className="font-medium text-gray-900">
                            {u.firstName} {u.lastName}
                          </p>

                          <p className="mt-0.5 text-xs text-gray-400">کاربر</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-700">
                      {ToPersianDigits(u.phone)}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-700">
                      {u.email}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium ${u.userStatus === "active" ? "text-green-700" : "text-red-700"} `}
                      >
                        {u.userStatus === "active" ? "فعال" : "غیرفعال"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        {/* مشاهده */}
                        <Link
                          to={`/admin/users/${u._id.toString()}`}
                          aria-label="مشاهده کاربر"
                          className="text-gray-500! hover:bg-indigo-50! hover:text-indigo-600!"
                        >
                          <VisibilityOutlined fontSize="small" />
                        </Link>

                        {/* سطل زباله */}

                        <DeleteUserBtn u={u} />
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr className="transition hover:bg-gray-50">
                <td
                  colSpan={5}
                  className="p-5  text-center text-sm text-gray-700"
                >
                  کاربری یافت نشد!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Empty Footer / Pagination Placeholder */}
      <div className="flex flex-col gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          {" "}
          {ToPersianDigits(number)} کاربر ثبت شده
        </p>

        <p className="text-xs text-gray-400">مدیریت کاربران</p>
      </div>
    </section>
  );
}
