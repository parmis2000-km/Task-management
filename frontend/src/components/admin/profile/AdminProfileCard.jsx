import { useEffect, useState } from "react";
import {
  Button,
  Divider,
  TextField,
} from "@mui/material";

import {
  PersonOutlineRounded,
  WorkOutlineRounded,
  PhoneOutlined,
  EmailOutlined,
  SaveOutlined,

} from "@mui/icons-material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Loading from "../../common/Loading";
import Error from "../../common/Error";
import { toast } from "react-toastify";
import { editUserProfile, getUserProfile } from "../../../services/userService";


export default function AdminProfileCard() {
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

  const { data: user, isPending: userPending , isError: userError } = useQuery({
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

  const { mutate,  isPending } = useMutation({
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
      console.log("onerror put user profile front:" , error);
      toast.error(error.message)
    }
  });

  if (userPending) {
    return <Loading />;
  }
  if (userError) {
    return <Error />;
  }
 
  return <>
 <section className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        {/* Profile Header */}
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-xl font-bold text-indigo-700">
            م
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              مریم احمدی
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              مدیر سیستم
            </p>
          </div>
        </div>

        <Divider />

        {/* Form */}
        <form>
          <div className="p-5 sm:p-6">
            <div className="mb-6">
              <h3 className="text-base font-bold text-gray-900">
                اطلاعات شخصی
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                اطلاعات زیر در پروفایل شما نمایش داده می‌شود.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* First Name */}
              <TextField
                name="firstName"
                label="نام"
                defaultValue="مریم"
                fullWidth
                required
                slotProps={{
                  input: {
                    startAdornment: (
                      <PersonOutlineRounded
                        className="!mr-2 !text-gray-400"
                        fontSize="small"
                      />
                    ),
                  },
                }}
              />

              {/* Last Name */}
              <TextField
                name="lastName"
                label="نام خانوادگی"
                defaultValue="احمدی"
                fullWidth
                required
                slotProps={{
                  input: {
                    startAdornment: (
                      <PersonOutlineRounded
                        className="!mr-2 !text-gray-400"
                        fontSize="small"
                      />
                    ),
                  },
                }}
              />

              {/* Role */}
              <TextField
                name="role"
                label="سمت"
                defaultValue="مدیر سیستم"
                fullWidth
                required
                slotProps={{
                  input: {
                    startAdornment: (
                      <WorkOutlineRounded
                        className="!mr-2 !text-gray-400"
                        fontSize="small"
                      />
                    ),
                  },
                }}
              />

              {/* Phone */}
              <TextField
                name="phone"
                label="شماره موبایل"
                defaultValue="۰۹۱۲۱۲۳۴۵۶۷"
                fullWidth
                required
                slotProps={{
                  input: {
                    startAdornment: (
                      <PhoneOutlined
                        className="!mr-2 !text-gray-400"
                        fontSize="small"
                      />
                    ),
                  },
                }}
              />

              {/* Email */}
              <TextField
                name="email"
                label="ایمیل"
                type="email"
                defaultValue="admin@example.com"
                fullWidth
                required
                className="sm:col-span-2"
                slotProps={{
                  input: {
                    startAdornment: (
                      <EmailOutlined
                        className="!mr-2 !text-gray-400"
                        fontSize="small"
                      />
                    ),
                  },
                }}
              />
            </div>
          </div>

          <Divider />

          {/* Actions */}
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:justify-end sm:p-6">
            <Button
              type="button"
              variant="outlined"
              className="!w-full !rounded-xl !py-2.5 sm:!w-auto"
            >
              انصراف
            </Button>

            <Button
              type="submit"
              variant="contained"
              startIcon={<SaveOutlined />}
              className="!w-full !rounded-xl !py-2.5 sm:!w-auto"
            >
              ذخیره تغییرات
            </Button>
          </div>
        </form>
      </section>
    </>
 
}
