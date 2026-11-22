// done

import { InputAdornment, Switch, TextField } from "@mui/material";
import { Mail, Phone } from "lucide-react";

export default function FormUserData({ setState, state, zod }) {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-6 p-5 sm:p-6 md:grid-cols-2">
      {/* نام */}
      <div className="min-w-0">
        <TextField
          fullWidth
          label="نام"
          name="firstName"
          value={state?.firstName}
          onChange={(e) =>
            setState((prev) => ({
              ...prev,
              firstName: e.target.value,
            }))
          }
        />
        {zod?.firstName?.[0] && (
          <p className="mt-1.5 text-xs leading-5 text-red-500">
            {zod.firstName[0]}
          </p>
        )}
      </div>

      {/* نام خانوادگی */}
      <div className="min-w-0">
        <TextField
          fullWidth
          label="نام خانوادگی"
          name="lastName"
          value={state?.lastName}
          onChange={(e) =>
            setState((prev) => ({
              ...prev,
              lastName: e.target.value,
            }))
          }
        />
        {zod?.lastName?.[0] && (
          <p className="mt-1.5 text-xs leading-5 text-red-500">
            {zod.lastName[0]}
          </p>
        )}
      </div>

      {/* شماره موبایل */}
      <div className="min-w-0">
        <TextField
          fullWidth
          label="شماره موبایل"
          name="phone"
          value={state?.phone}
          onChange={(e) =>
            setState((prev) => ({
              ...prev,
              phone: e.target.value,
            }))
          }
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Phone size={18} className="text-gray-400" />
                </InputAdornment>
              ),
            },
          }}
        />
        {zod?.phone?.[0] && (
          <p className="mt-1.5 text-xs leading-5 text-red-500">
            {zod.phone[0]}
          </p>
        )}
      </div>

      {/* ایمیل */}
      <div className="min-w-0">
        <TextField
          fullWidth
          label="ایمیل"
          name="email"
          type="email"
          value={state?.email}
          onChange={(e) =>
            setState((prev) => ({
              ...prev,
              email: e.target.value,
            }))
          }
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Mail size={18} className="text-gray-400" />
                </InputAdornment>
              ),
            },
          }}
        />
        {zod?.email?.[0] && (
          <p className="mt-1.5 text-xs leading-5 text-red-500">
            {zod.email[0]}
          </p>
        )}
      </div>

      {/* وضعیت حساب کاربری */}
      <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between md:col-span-2">
        <div>
          <p className="text-sm font-semibold text-gray-800">
            وضعیت حساب کاربری
          </p>
          <p className="mt-1 text-xs text-gray-500">
            فعال یا غیرفعال کردن حساب
          </p>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span
            className={`text-sm font-semibold ${
              state?.userStatus === "active" ? "text-green-600" : "text-red-500"
            }`}
          >
            {state?.userStatus === "active" ? "فعال" : "غیرفعال"}
          </span>

          <Switch
          name="userStatus"
            checked={state?.userStatus === "active"}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                userStatus: e.target.checked ? "active" : "inactive",
              }))
            }
            color="success"
            className="
          [&_.MuiSwitch-track]:bg-red-300
          [&_.MuiSwitch-switchBase.Mui-checked]:text-green-600
          [&_.MuiSwitch-switchBase.Mui-checked+.MuiSwitch-track]:bg-green-500
        "
          />
        
        </div>
      </div>
    </div>
  );
}
