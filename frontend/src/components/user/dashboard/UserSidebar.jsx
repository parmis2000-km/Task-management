// done

import { useEffect } from "react";
import { LayoutDashboard, ListTodo, Menu, UserRound, X } from "lucide-react";
import { Drawer, IconButton, List, ListItemButton } from "@mui/material";
import { NavLink, useLocation } from "react-router-dom";


export default function UserSidebar({ open, setOpen }) {
  const location = useLocation();


  
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, setOpen]);

  const menuItems = [
    {
      label: "داشبورد",
      path: "/user",
      icon: LayoutDashboard,
      end: true,
    },
    {
      label: "وظیفه‌های من",
      path: "/user/tasks",
      icon: ListTodo,
    },
    {
      label: "پروفایل",
      path: "/user/profile",
      icon: UserRound,
    },
  ];

  return (
    <>
      {/* Menu Button */}
      <div className="fixed right-5 top-4 z-60">
        <IconButton
          onClick={() => setOpen(true)}
          aria-label="باز کردن منو"
          size="small"
        >
          <Menu size={22} />
        </IconButton>
      </div>

      {/* Sidebar Drawer */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <div dir="rtl" className="w-72">
          {/* Drawer Header */}
          <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4">
            <span className="font-bold text-gray-900">پنل کاربری</span>

            <IconButton
              onClick={() => setOpen(false)}
              size="small"
              aria-label="بستن منو"
            >
              <X size={20} />
            </IconButton>
          </div>

          {/* Navigation */}
          <List className="p-3">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className="mb-1 block"
                >
                  {({ isActive }) => (
                    <ListItemButton
                      className={`rounded-xl ${
                        isActive
                          ? "bg-indigo-50 text-indigo-600"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <Icon size={20} className="ml-3" />

                      <span className="text-sm font-medium">{item.label}</span>
                    </ListItemButton>
                  )}
                </NavLink>
              );
            })}
          </List>
        </div>
      </Drawer>
    </>
  );
}
