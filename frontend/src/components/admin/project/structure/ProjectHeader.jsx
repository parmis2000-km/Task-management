// done

import { Link, useNavigate } from "react-router-dom";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import DeleteBtn from "../projectList/DleteProjectBtn";

export default function ProjectHeader({ mode, initialProjectData, projectId }) {
  const navigate = useNavigate();
  return (
    <>
      {mode === "create" && (
        <div className="mb-8 ">
          <h1 className="text-2xl font-bold text-gray-900">ساخت پروژه جدید</h1>

          <p className="mt-2 text-sm text-gray-500">
            اطلاعات پروژه را وارد کنید و پروژه جدید را ایجاد کنید.
          </p>
        </div>
      )}
      {mode === "edit" && (
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              to="/admin/projects"
              className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-gray-900"
            >
              <ArrowForwardRoundedIcon fontSize="small" />
              بازگشت به پروژه‌ها
            </Link>

            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">جزئیات پروژه</h1>

              {initialProjectData?.status === "progressing" && (
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
                  در حال انجام
                </span>
              )}

              {initialProjectData?.status === "completed" && (
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                  تکمیل شده
                </span>
              )}

              {initialProjectData?.status === "dropped" && (
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600">
                  لغو شده
                </span>
              )}
            </div>

            <p className="mt-2 text-sm text-gray-500">
              اطلاعات پروژه را مشاهده و ویرایش کنید.
            </p>
          </div>

          <DeleteBtn
            p={projectId}
            onDeleteSuccess={() => navigate("/admin/projects")}
          />
        </div>
      )}
    </>
  );
}
