import { ArrowBackRounded } from "@mui/icons-material";
import { Button, Divider } from "@mui/material";

export default function UsersList({users}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm xl:col-span-3">
      <div className="flex items-center justify-between p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900">کاربران</h2>

          <p className="mt-1 text-sm text-gray-500">وضعیت کلی کاربران سیستم</p>
        </div>

        <Button
          variant="text"
          endIcon={<ArrowBackRounded />}
          className="!rounded-xl"
        >
          همه کاربران
        </Button>
      </div>

      <Divider />

      <div className="overflow-x-auto">
        <table className="w-full min-w-150 text-right">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                کاربر
              </th>

              <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                انجام شده
              </th>

              <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                فعال
              </th>

              <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                وضعیت
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {users.map((user) => (
              <tr key={user.id} className="transition-colors hover:bg-gray-50">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                      {user.name[0]}
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {user.name}
                      </p>

                      <p className="mt-0.5 text-xs text-gray-400">
                        {user.role}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4 text-sm font-medium text-gray-700">
                  {user.completed}
                </td>

                <td className="px-5 py-4 text-sm text-gray-700">
                  {user.active}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      user.status === "فعال"
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
