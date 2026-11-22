// complete the cancle and complete task buttons!

import { Check, Eye, X } from "lucide-react";
import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { formatPersianDate } from "../../../../utils/toPersianDate";
import Loading from "../../../common/Loading";
import Error from "../../../common/Error";
import { getUserTasks } from "../../../../services/tasks";

export default function TasksList() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["userTasks"],
    queryFn: getUserTasks,
  });

  if (isPending) {
    return <Loading />;
  }

  if (isError) {
    return <Error />;
  }

  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      {/* Page Header */}
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-gray-900">وظیفه‌های من</h1>

        <p className="mt-1 text-sm text-gray-500">
          وظیفه‌های محول شده توسط مدیر را مشاهده و وضعیت آن‌ها را به‌روزرسانی
          کنید.
        </p>
      </div>

      {/* Tasks Table */}
      <Paper
        elevation={0}
        className="overflow-hidden rounded-2xl border border-gray-200"
      >
        <TableContainer dir="rtl" className="w-full">
          <Table
            dir="rtl"
            sx={{
              direction: "rtl",
              minWidth: 850,
            }}
          >
            <TableHead>
              <TableRow className="bg-gray-50">
                <TableCell align="right" className="font-bold">
                  عنوان وظیفه
                </TableCell>
                <TableCell align="right" className="font-bold">
                  وضعیت وظیفه
                </TableCell>
                <TableCell align="right" className="font-bold">
                  اولویت
                </TableCell>

                <TableCell align="right" className="font-bold">
                  پروژه مربوطه
                </TableCell>

                <TableCell align="right" className="font-bold">
                  ددلاین پروژه
                </TableCell>

                <TableCell align="center" className="font-bold">
                  عملیات
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {data?.project?.length > 0 ? (
                data?.project.map((project) =>
                  project.task.map((t, i) => {
                    return (
                      <TableRow key={t._id?.toString() || i}>
                        {/* Task title */}
                        <TableCell align="right" className="whitespace-nowrap">
                          <span className="font-medium text-gray-800">
                            {t.taskTitle}
                          </span>
                        </TableCell>

                        {/* Status */}
                        <TableCell align="right" className="whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                              t.status === "not_started"
                                ? "bg-gray-100 text-gray-600"
                                : t.status === "progressing"
                                  ? "bg-amber-50 text-amber-600"
                                  : t.status === "completed"
                                    ? "bg-green-50 text-green-600"
                                    : "bg-red-50 text-red-600"
                            }`}
                          >
                            {t.status === "not_started"
                              ? "شروع نشده"
                              : t.status === "progressing"
                                ? "در حال انجام"
                                : t.status === "completed"
                                  ? "تکمیل شده"
                                  : "لغو شده"}
                          </span>
                        </TableCell>

                        {/* Priority */}
                        <TableCell align="right" className="whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                              t.taskPriority === "high"
                                ? "bg-red-50 text-red-600"
                                : t.taskPriority === "medium"
                                  ? "bg-amber-50 text-amber-600"
                                  : "bg-green-50 text-green-600"
                            }`}
                          >
                            {t.taskPriority === "high"
                              ? "زیاد"
                              : t.taskPriority === "medium"
                                ? "متوسط"
                                : "کم"}
                          </span>
                        </TableCell>

                        {/* Project */}
                        <TableCell align="right" className="whitespace-nowrap">
                          <span className="font-medium text-gray-800">
                            {project.projectName}
                          </span>
                        </TableCell>

                        {/* Deadline */}
                        <TableCell align="right" className="whitespace-nowrap">
                          <span className="font-medium text-gray-800">
                            {formatPersianDate(project.deadline)}
                          </span>
                        </TableCell>

                        {/* Actions */}
                        {/* Operations */}
                        <TableCell align="center">
                          <div className="flex items-center justify-center gap-1">
                            {/* Details */}
                            <Tooltip title="مشاهده جزئیات">
                              <IconButton
                                component={Link}
                                to={`/user/tasks/${t._id?.toString()}`}
                                size="small"
                                aria-label="مشاهده جزئیات"
                                className="text-indigo-600"
                              >
                                <Eye size={18} />
                              </IconButton>
                            </Tooltip>

                            {/* In Progress */}
                            {/* <Tooltip title="لغو وظیفه">
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleStatusChange(
                                    t._id?.toString(),
                                    "dropped",
                                  )
                                }
                                aria-label="لغو وظیفه"
                                className={
                                  t.status === "dropped"
                                    ? "bg-red-50 text-red-600"
                                    : "text-gray-500"
                                }
                              >
                                <X size={18} />
                              </IconButton>
                            </Tooltip> */}

                            {/* Completed */}
                            {/* <Tooltip title="تکمیل وظیفه">
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleStatusChange(
                                    t._id?.toString(),
                                    "completed",
                                  )
                                }
                                aria-label="تکمیل وظیفه"
                                className={
                                  t.status === "completed"
                                    ? "bg-emerald-50 text-emerald-600"
                                    : "text-gray-500"
                                }
                              >
                                <Check size={18} />
                              </IconButton>
                            </Tooltip> */}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  }),
                )
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <div className="py-5 text-sm text-gray-500">
                      وظیفه ای وجود ندارد.
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </div>
  );
}
