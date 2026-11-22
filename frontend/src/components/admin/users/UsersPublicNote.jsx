// done

import { CampaignOutlined } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "react-toastify";
import { flattenError, ZodError } from "zod";
import { useState } from "react";
import { Loader } from "lucide-react";
import PublicNotesList from "./PublicNotesList";
import { postPublicNotes } from "../../../services/notes";

export default function UsersPublicNote() {
  const queryClient = useQueryClient();
  const [zod, setZod] = useState({});
  const [err, setErr] = useState();
  const [open, setOpen] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationKey: ["publicNote"],
    mutationFn: (formData) => postPublicNotes(formData, setErr),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["publicNote"],
      });

      toast.success(data?.message);
      setZod({});
    },
    onError: (error) => {
      if (error instanceof ZodError) {
        console.log(error);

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
    <section className="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
          <CampaignOutlined />
        </div>

        {/* فرم اطلاعیه کاربران */}
        <form action={mutate} className="min-w-0 flex-1">
          <h2 className="font-bold text-gray-900">اطلاعیه عمومی کاربران</h2>
          <p className="mt-1 text-sm leading-6 text-gray-500">
            این متن برای تمام کاربران نمایش داده می‌شود.
          </p>
          <div className="mt-4">
            <TextField
              name="publicNote"
              label="متن اطلاعیه"
              placeholder="مثلاً: جلسه هفتگی تیم روز دوشنبه برگزار می‌شود."
              multiline
              rows={3}
              fullWidth
              className="bg-white!"
            />
          </div>
          {zod && <p className="text-red-500 text-[12px] my-2">{zod?.[0]}</p>}
          {err && <p className="text-red-500 text-[12px] my-2">{err}</p>}

          <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outlined"
              onClick={() => setOpen(true)}
              className="w-full! rounded-xl! px-5! py-2.5! sm:w-auto!"
            >
              لیست اطلاعیه‌ها
            </Button>

            <Button
              disabled={isPending}
              type="submit"
              variant="contained"
              className="flex!  w-full! items-center! justify-center! rounded-xl! sm:w-[108.29px]!"
            >
              {isPending ? (
                <Loader size={20} className="animate-spin" />
              ) : (
                "ثبت اطلاعیه"
              )}
            </Button>
          </div>
        </form>

        <PublicNotesList open={open} setOpen={setOpen} />
      </div>
    </section>
  );
}
