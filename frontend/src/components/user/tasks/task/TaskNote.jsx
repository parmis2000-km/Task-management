// done

import { Button, TextField } from "@mui/material";
import { Loader, Save } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { editTaskNote } from "../../../../services/tasks";


export default function TaskNote({ note, setNote, taskId }) {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationKey: ["oneUserNote"],
    mutationFn: (formData) => editTaskNote(formData , taskId),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["oneTask"],
      });
      queryClient.invalidateQueries({
        queryKey: ["oneUser"],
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
        <h2 className="mb-4 font-bold text-gray-900">یادداشت شخصی</h2>

        <TextField
          fullWidth
          multiline
          minRows={5}
          value={note}
          name="taskNote"
          onChange={(event) => setNote(event.target.value)}
          placeholder="توضیحات یا یادداشت خود را وارد کنید."
        />

        <div className="mt-4 flex justify-end">
          <Button
            disabled={isPending}
            type="submit"
            variant="contained"
            startIcon={isPending ? "" : <Save size={17} className="text-white" />}
            className="rounded-lg! bg-indigo-600! p-2! text-sm! font-medium! normal-case! shadow-none! hover:bg-indigo-700!"
            sx={{
              fontFamily: "inherit",
              "& .MuiButton-startIcon": {
                marginInlineEnd: "8px",
                marginInlineStart: 0,
              },
            }}
          >
            {isPending ? (
              <Loader size={18} className="animate-spin text-white" />
            ) : (
              "ذخیره"
            )}
          </Button>
        </div>
      </form>
    </section>
  );
}
