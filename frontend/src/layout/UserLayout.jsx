import { useState } from "react";
import { Outlet } from "react-router-dom";

import UserHeader from "../components/user/dashboard/UserHeader";
import UserSidebar from "../components/user/dashboard/UserSidebar";


export default function UserLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F5F7FA]"
    >
      <UserHeader />

      <UserSidebar
        open={open}
        setOpen={setOpen}
      />

      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}
