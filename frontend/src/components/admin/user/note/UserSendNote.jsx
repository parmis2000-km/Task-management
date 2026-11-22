// done

import { FlagOutlined, SendRounded } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useState } from "react";
import { toast } from "react-toastify";
import { ZodError, flattenError } from "zod";
import { Loader } from "lucide-react";
import UserNotesList from "./UserNotesList";

import { postUserNote } from "../../../../services/notes";

export default function UserSendNote({ userId }) {
  const [zod, setZod] = useState({});
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationKey: ["privateNote"],
    mutationFn: (formData) => postUserNote(formData, setErr),
    onSuccess: (data) => {
     queryClient.invalidateQueries({
  queryKey: ["privateNote"],
});

queryClient.invalidateQueries({
  queryKey: ["privateNotes", userId],
});

      toast.success(data?.message);
      setZod({});
    },
    onError: (error) => {
      if (error instanceof ZodError) {
        const errors = [];
        for (const key in flattenError(error).fieldErrors) {
          errors.push(...flattenError(error).fieldErrors[key]);
        }
        setZod(errors);
        return;
      }
      setErr(error.message);
      toast.error(error?.message);
    },
  });

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <FlagOutlined />
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-900">پیام عملکرد کاربر</h2>

          <p className="mt-1 text-sm leading-6 text-gray-500">
            می‌توانید یک یادداشت یا بازخورد درباره عملکرد این کاربر ثبت کنید.
          </p>
        </div>
      </div>
      <form action={mutate}>
        <TextField
          name="privateNote"
          label="پیام عملکرد"
          placeholder="مثلاً: عملکرد شما در پروژه اخیر بسیار خوب بوده است..."
          multiline
          rows={4}
          fullWidth
        />
        {zod && <p className="text-red-500 text-[12px] my-2">{zod?.[0]}</p>}
        {err && <p className="text-red-500 text-[12px] my-2">{err}</p>}
        <input type="hidden" name="userId" defaultValue={userId} />

        <div className="mt-4 flex  justify-end gap-3">
          <Button
            type="button"
            variant="outlined"
            onClick={() => setOpen(true)}
            className="w-full! rounded-xl! px-5! py-2.5! sm:w-auto!"
          >
            لیست پیام ها
          </Button>

          <Button
            type="submit"
            variant="contained"
            className="flex justify-center items-center rounded-xl! py-2.5! sm:w-auto! w-37.5!"
            disabled={isPending}
          >
            {isPending ? (
              <Loader className="animate-spin" size={20} />
            ) : (
              <span className="flex items-center justify-center gap-2">
                <SendRounded className="text-[18px]!" />
                <span>ثبت پیام</span>
              </span>
            )}
          </Button>
        </div>
      </form>
      <UserNotesList open={open} setOpen={setOpen} userId={userId} />
    </section>
  );
}
