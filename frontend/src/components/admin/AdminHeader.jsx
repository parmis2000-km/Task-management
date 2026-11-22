// done

import AdminSidebar from "./AdminSidebar";
import { Menu } from "lucide-react";

import SignOut from "../common/SignoutBtn";

export default function AdminHeader({ open, setOpen }) {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-5 shadow-sm">
        <button
          onClick={() => setOpen(true)}
          className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-gray-600 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900"
          aria-label="باز کردن منو"
        >
          <Menu size={22} />
        </button>

        <SignOut />
      </header>

      <AdminSidebar open={open} setOpen={setOpen} />
    </>
  );
}
