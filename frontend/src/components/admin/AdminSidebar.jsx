// done

import Drawer from "@mui/material/Drawer";
import { NavLink } from "react-router-dom";

export default function AdminSidebar({ open, setOpen }) {
  return (
    <>
      <Drawer open={open} anchor="right" onClose={() => setOpen(false)}>
        <aside className="w-75 h-screen bg-gray-900 text-white">
          <nav className="flex flex-col gap-2 p-5">
            <NavLink
            onClick={() => setOpen(false)}
              end
              to="/admin"
              className={({ isActive }) =>
                `flex items-center rounded-lg px-4 py-3 transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              داشبورد
            </NavLink>

            <NavLink
            onClick={() => setOpen(false)}
              to="/admin/projects"
              className={({ isActive }) =>
                `flex items-center rounded-lg px-4 py-3 transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              پروژه‌ها
            </NavLink>

            <NavLink
            onClick={() => setOpen(false)}
              to="/admin/users"
              className={({ isActive }) =>
                `flex items-center rounded-lg px-4 py-3 transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              کاربران
            </NavLink>

            <NavLink
            onClick={() => setOpen(false)}
              to="/admin/profile"
              className={({ isActive }) =>
                `flex items-center rounded-lg px-4 py-3 transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              پروفایل
            </NavLink>
          </nav>
        </aside>
      </Drawer>
    </>
  );
}
