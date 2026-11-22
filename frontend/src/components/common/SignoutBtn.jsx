// done

import { useMutation } from "@tanstack/react-query";

import { useNavigate } from "react-router-dom";
import { Loader, LogOut } from "lucide-react";

import { toast } from "react-toastify";

import { signOut } from "../../services/authService";

export default function SignOut() {
  const navigate = useNavigate();
  const { mutate, isPending } = useMutation({
    mutationKey: ["signOut"],
    mutationFn: () => signOut(toast),
    onSuccess: (data) => {
      navigate("/");
      toast.success(data.message);
    },
  });

  return (
    <form action={mutate}>
      <button
        disabled={isPending}
        className="cursor-pointer flex size-10 items-center justify-center rounded-lg text-gray-500 transition-all duration-200 hover:bg-red-50 hover:text-red-500"
        aria-label="خروج"
      >
        {isPending ? (
          <Loader className="animate-spin" size={20} />
        ) : (
          <LogOut size={20} />
        )}
      </button>
    </form>
  );
}
