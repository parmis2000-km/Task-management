// done

import { Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { toast } from "react-toastify";
import { editTaskProgress } from "../../../../services/tasks";

export default function TaskProgress({ taskId, progress, setProgress }) {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationKey: ["taskProgress"],
    mutationFn: (formData) => editTaskProgress(taskId, formData),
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
      toast.error(error?.message);
    },
  });

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <form action={mutate}>
        <div className="mb-5 flex items-center justify-between px-1">
          <h2 className="font-bold text-gray-900">پیشرفت وظیفه</h2>

          <Button
            type="submit"
            variant="contained"
            disabled={isPending}
            className="rounded-lg! bg-indigo-600!  p-1! text-sm! font-medium! normal-case! shadow-none! hover:bg-indigo-700! flex items-center justify-center"
          >
            {isPending ? (
              <Loader size={18} className="animate-spin text-white" />
            ) : (
              "ثبت"
            )}
          </Button>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-gray-500">میزان پیشرفت</span>

          <span className="font-bold text-indigo-600">{progress}٪</span>
        </div>

        <input
          type="range"
          name="taskProgress"
          min="0"
          max="100"
          value={progress}
          onChange={(event) => setProgress(Number(event.target.value))}
          className="w-full accent-indigo-600"
        />
      </form>
      <p className="text-sm leading-7 text-gray-500">
        با ثبت درصد پیشرفت، مدیر می‌تواند روند انجام این وظیفه را در داشبورد خود
        پیگیری کند.
      </p>
    </section>
  );
}
