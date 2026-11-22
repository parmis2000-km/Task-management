import { Outlet } from "react-router-dom";
import AdminHeader from "../components/admin/AdminHeader";
import {  useState } from "react";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  
  return (
    <>
      <div className={`w-full  `}>
        <section className={`fixed top-0 left-0 right-0 z-50 bg-white`}>
          <AdminHeader open={open} setOpen={setOpen} />
        </section>
        <main className={`   px-5 bg-[#F5F7FA] min-h-screen `}>
          <Outlet />
        </main>
      </div>
    </>
  );
}
