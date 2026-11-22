// done

import { Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { Loader } from "lucide-react";
import { deleteProject } from "../../../../services/projects";

export default function DeleteBtn({ p, onDeleteSuccess }) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationKey: ["deleteProject"],
    mutationFn: () => deleteProject(p, toast),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
      onDeleteSuccess?.();
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  return (
    <Button
      onClick={() => mutate()}
      type="button"
      variant="outlined"
      color="error"
      className="w-full! min-w-29.25! rounded-xl! py-2.5! sm:w-auto! flex justify-center items-center"
    >
      {isPending ? (
        <Loader className="animate-spin" size={20} />
      ) : (
        <span>
          <DeleteOutlineRoundedIcon />
          حذف پروژه
        </span>
      )}
    </Button>
  );
}
