// done

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ProfileHeader from "./ProfileHeader";
import FormHeader from "./FormHeader";
import FormUserData from "./FormUserData";
import FormUserBtns from "./FormUserBtns";
import Loading from "../../common/Loading";
import Error from "../../common/Error";
import { toast } from "react-toastify";
import { editUserProfile, getUserProfile } from "../../../services/userService";

export default function Profile() {
  const [state, setState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    userStatus: "",
  });
  const [zod, setZod] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    userStatus: "",
  });

  const queryClient = useQueryClient();

  const {
    data: user,
    isPending: userPending,
    isError: userError,
  } = useQuery({
    queryKey: ["userProfile"],
    queryFn: getUserProfile,
  });
  useEffect(() => {
    if (user) {
      setState({
        email: user.user.email,
        firstName: user.user.firstName,
        lastName: user.user.lastName,
        phone: user.user.phone,
        userStatus: user.user.userStatus,
      });
    }
  }, [user]);

  const { mutate, isPending } = useMutation({
    mutationKey: ["userProfile"],
    mutationFn: () => editUserProfile(state, setZod),
    onSuccess: (data) => {
      setState({
        email: user.user.email,
        firstName: user.user.firstName,
        lastName: user.user.lastName,
        phone: user.user.phone,
        userStatus: user.user.userStatus,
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

  if (userPending) {
    return <Loading />;
  }
  if (userError) {
    return <Error />;
  }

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
              user={user}
              state={state}
              zod={zod}
            />

            <FormUserBtns
              isPending={isPending}
              onCancle={() => {
                setState({
                  email: user.user.email,
                  firstName: user.user.firstName,
                  lastName: user.user.lastName,
                  phone: user.user.phone,
                  userStatus: user.user.userStatus,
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
