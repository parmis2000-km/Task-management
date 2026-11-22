// done

import {  useState } from "react";
import { useMutation,  useQueryClient } from "@tanstack/react-query";
import ProfileHeader from "../structure/ProfileHeader";
import FormHeader from "../structure/FormHeader";
import FormUserData from "../structure/FormUserData";
import FormUserBtns from "../structure/FormUserBtns";

import { toast } from "react-toastify";
import { editUserProfile } from "../../../../services/userService";

export default function Profile({user}) {
   const [state, setState] = useState(() => ({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    userStatus: user.userStatus,
  }));
  const [zod, setZod] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    userStatus: "",
  });

  const queryClient = useQueryClient();


  const { mutate, isPending } = useMutation({
    mutationKey: ["userProfile"],
    mutationFn: () => editUserProfile(state, setZod),
    onSuccess: (data) => {
      setState({
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        userStatus: user.userStatus,
      });
      setZod({});
      queryClient.invalidateQueries({
        queryKey: ["userProfile"],
      });
      if (data.modifiedCount) {
        toast.info(data.message);
      } else {
        toast.success(data.message);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

 

  return (
    <>
      <div
        dir="rtl"
        className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8"
      >
        <ProfileHeader />

        <form action={mutate}>
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <FormHeader />

            <FormUserData
              setState={setState}
              state={state}
              zod={zod}
            />

            <FormUserBtns
              isPending={isPending}
              onCancle={() => {
                setState({
                  email: user.email,
                  firstName: user.firstName,
                  lastName: user.lastName,
                  phone: user.phone,
                  userStatus: user.userStatus,
                });
                setZod({
                  firstName: "",
                  lastName: "",
                  email: "",
                  phone: "",
                  userStatus: "",
                });
              }}
            />
          </div>
        </form>
      </div>
    </>
  );
}
