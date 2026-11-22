// done

import { Button, Checkbox } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  Clock3,
  Loader,
  LoaderCircle,
  XCircle,
} from "lucide-react";
import { toast } from "react-toastify";
import { editTaskStatus } from "../../../../services/tasks";

export default function TaskStatus({ status, setStatus, taskId , showInDashboard , setShowInDashboard }) {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationKey: ["taskStatus"],
    mutationFn: (formData) => editTaskStatus(taskId, formData),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["oneTask"],
      });
      if (data.modifiedCount) {
        toast.info(data.message);
        return;
      }
      toast.success(data.message);
    },
    onError: (error) => {
      setShowInDashboard()
      toast.error(error?.message);
    },
  });

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <form action={mutate}>
        <div className="mb-5 flex items-center justify-between px-1">
          <h2 className="font-bold text-gray-900">وضعیت وظیفه</h2>

          <Button
            type="submit"
            variant="contained"
            disabled={isPending}
            className="rounded-lg! bg-indigo-600!  p-1! text-sm! font-medium! normal-case! shadow-none! hover:bg-indigo-700! flex justify-center items-center"
          >
            {isPending ? (
              <Loader size={18} className="animate-spin text-white" />
            ) : (
              "ثبت"
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-[12px]">
          <label
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[12px] font-medium transition ${
              status === "not_started"
                ? "border-gray-300 bg-gray-50 text-gray-700"
                : "border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            <input
              type="radio"
              name="status"
              value="not_started"
              checked={status === "not_started"}
              onChange={(e) => setStatus(e.target.value)}
              className="sr-only"
            />
            <Clock3 size={18} />
            شروع نشده
          </label>

          <label
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[12px] font-medium transition ${
              status === "progressing"
                ? "border-amber-200 bg-amber-50 text-amber-700"
                : "border-gray-200 text-gray-500 hover:border-amber-200 hover:bg-amber-50"
            }`}
          >
            <input
              type="radio"
              name="status"
              value="progressing"
              checked={status === "progressing"}
              onChange={(e) => setStatus(e.target.value)}
              className="sr-only"
            />
            <LoaderCircle size={18} />
            در حال انجام
          </label>

          <label
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[12px] font-medium transition ${
              status === "completed"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-gray-200 text-gray-500 hover:border-emerald-200 hover:bg-emerald-50"
            }`}
          >
            <input
              type="radio"
              name="status"
              value="completed"
              checked={status === "completed"}
              onChange={(e) => setStatus(e.target.value)}
              className="sr-only"
            />
            <CheckCircle2 size={18} />
            تکمیل شده
          </label>

          <label
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[12px] font-medium transition ${
              status === "dropped"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-gray-200 text-gray-500 hover:border-red-200 hover:bg-red-50"
            }`}
          >
            <input
              type="radio"
              name="status"
              value="dropped"
              checked={status === "dropped"}
              onChange={(e) => setStatus(e.target.value)}
              className="sr-only"
            />
            <XCircle size={18} />
            لغو شده
          </label>
        </div>
        <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 sm:p-4">
          <label className="flex w-full cursor-pointer items-center gap-2.5">
            <Checkbox
              name="showInDashboard"
              value="true"
              checked={showInDashboard === true}
              onChange={(e) => setShowInDashboard(e.target.checked)}
              sx={{
                color: "#a5b4fc",
                "&.Mui-checked": {
                  color: "#4f46e5",
                },
                padding: "6px",
                flexShrink: 0,
              }}
            />

            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-sm font-semibold text-gray-800">
                نمایش در داشبورد
              </span>
              <span className="text-[11px] leading-5 text-gray-500">
                این تسک در صفحه اصلی کاربر نمایش داده شود.
              </span>
            </div>
          </label>
        </div>
      </form>
    </section>
  );
}
