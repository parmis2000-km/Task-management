
import UnderDevelopment from "../progressing/progressingPage";


export default function AdminProfile() {
  const items = [
    {
      completed: true,
      title: "طراحی و پیاده سازی فرم نمایش و ویرایش اطلاعات مدیر",
    },
    { completed: false, 
      title: "فچ و دریافت اطلاعات مدیر" },
    {
      completed: false,
      title: "اتصال فرم به بک اند و امکان ویرایش اطلاعات",
    },
  ];
  return (
    <div className="mx-auto w-full max-w-4xl pb-10 pt-20">
      {/* Page Header */}
      <div className="mb-6">
        <p className="text-sm text-gray-500">حساب کاربری</p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900">پروفایل مدیر</h1>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          اطلاعات حساب کاربری خود را مشاهده و ویرایش کنید.
        </p>
      </div>

      {/* Profile Card */}

      {/* <AdminProfileCard/> */}
      <UnderDevelopment items={items} />
    </div>
  );
}
