// done

import { Button } from "@mui/material";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import { ChevronLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { formatPersianDate } from "../../../utils/toPersianDate";
import DeleteBtn from "./DleteProjectBtn";
import Loading from "../../common/Loading";
import { getAllProjects } from "../../../services/projects";

export default function ProjectCard() {
  const [number, setNumber] = useState();
  const navigate = useNavigate();
  const { data, isError, error, isPending } = useQuery({
    queryKey: ["projects"],
    queryFn: getAllProjects,
  });

  useEffect(() => {
    if (data) {
      setNumber(data.projectData.length);
    }
    if (isError) {
      toast.error(error.message);
      navigate(data.redirectTo);
    }
  }, [data, isError, error]);

  if (isPending) {
    return <Loading />;
  }
  return (
    <div className="flex flex-wrap justify-center items-center gap-1 w-full my-2">
      <h1 className="w-full text-start text-2xl font-bold text-gray-900 lg:pb-8.25">لیست پروژه ها:</h1>
      {data && data.projectData && data.projectData.length > 0 ? (
        data.projectData.map((p) => {
          return (
            <article
              key={p._id.toString()}
              className="flex w-full max-w-2xl flex-col my-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
            >
              {/* اطلاعات پروژه */}
              <div className="min-w-0">
                <div className="flex items-center gap-3 min-w-0">
                  <h2 className="min-w-0 truncate text-lg font-bold text-gray-900 sm:text-xl line-clamp-1">
                    {p.projectName}
                  </h2>

                  {p.status === "progressing" && (
                    <span className="shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
                      در حال انجام
                    </span>
                  )}

                  {p.status === "completed" && (
                    <span className="shrink-0 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                      تکمیل شده
                    </span>
                  )}

                  {p.status === "dropped" && (
                    <span className="shrink-0 rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600">
                      لغو شده
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                  <CalendarMonthOutlinedIcon fontSize="small" />

                  <span>مهلت:</span>

                  <time
                    dateTime="1405-07-30"
                    className="font-medium text-gray-700"
                  >
                    {formatPersianDate(p.deadline)}
                  </time>
                </div>
              </div>

              {/* دکمه‌ها */}
              <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-end">
                <DeleteBtn p={p._id.toString()} />
                <Link to={`/admin/projects/${p._id.toString()}`}>
                  <Button
                    type="button"
                    variant="contained"
                    className="w-full! rounded-xl! py-2.5! sm:w-auto! flex items-center justify-center"
                  >
                    <span>مشاهده پروژه</span>
                    <ChevronLeft />
                  </Button>
                </Link>
              </div>
            </article>
          );
        })
      ) : (
        <p className="my-5">پروژه ای جهت نمایش وجود ندارد.</p>
      )}
    </div>
  );
}
