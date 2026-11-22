import { Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { toast } from "react-toastify";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { deleteTask } from "../../../services/tasks";

export default function DeleteTaskBtn({
  taskId,
  onDeleteSuccess,
  title,
  projectId,
}) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationKey: ["deleteTask"],
    mutationFn: () => deleteTask(taskId, toast),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["project", projectId],
      });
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
    <>
      <Button
        onClick={() => mutate()}
        type="button"
        variant="outlined"
        size="small"
        color="error"
        className="w-full! sm:w-auto!  rounded-lg! flex justify-center items-center"
      >
        {isPending ? (
          <Loader className="animate-spin" size={20} />
        ) : title ? (
          <span>
            <DeleteOutlineRoundedIcon />
            حذف وظیفه
          </span>
        ) : (
          <DeleteOutlineRoundedIcon />
        )}
      </Button>
    </>
  );
}
