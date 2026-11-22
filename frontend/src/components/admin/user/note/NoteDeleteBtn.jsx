// done

import { Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { toast } from "react-toastify";
import { deleteUserNote } from "../../../../services/notes";

export default function NoteDeleteBtn({ note, userId }) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationKey: ["privateNote"],
    mutationFn: () => deleteUserNote(userId, note),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["privateNotes", userId],
      });
      toast.success(data?.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  return (
    <form action={mutate}>
      <Button
        disabled={isPending}
        type="submit"
        color="error"
        variant="outlined"
        className="rounded-lg! text-xs! w-[94.64px]! flex justify-center items-center"
      >
        {isPending ? <Loader size={20} className="animate-spin" /> : "حذف پیام"}
      </Button>
    </form>
  );
}
