// done

import { DeleteOutlineRounded } from "@mui/icons-material";
import { Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { toast } from "react-toastify";
import { deleteUserBtn } from "../../../services/users";


export default function DeleteUserBtn({ u }) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationKey: ["users"],
    mutationFn: () => deleteUserBtn(u),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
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
        type="submit"
        color="error"
        aria-label="حذف کاربر"
        className="flex justify-center items-center"
      >
        {isPending ? (
          <Loader size={20} className="animate-spin" />
        ) : (
          <DeleteOutlineRounded fontSize="small" />
        )}
      </Button>
    </form>
  );
}
