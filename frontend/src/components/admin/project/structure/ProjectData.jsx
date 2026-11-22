// done

import { TextField } from "@mui/material";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalali";

import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { formatPersianDate } from "../../../../utils/toPersianDate";

import { faIR } from "@mui/x-date-pickers/locales";

export default function ProjectData({
  description,
  setProjectData,
  projectData,
  projectName,
  deadline,
  lableDeadline,
  zod,
}) {
  return (
    <>
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">اطلاعات پروژه</h2>

        <p className="mt-1 text-sm text-gray-500">
          اطلاعات اصلی پروژه را وارد نمایید.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* نام پروژه */}
        <TextField
          name="projectName"
          label="نام پروژه"
          value={projectName}
          onChange={(e) => {
            setProjectData({
              ...projectData,
              projectName: e.target.value,
            });
          }}
          fullWidth
        />

        <LocalizationProvider
          dateAdapter={AdapterDateFnsJalali}
          localeText={
            faIR.components.MuiLocalizationProvider.defaultProps.localeText
          }
        >
          <DatePicker
            label={
              lableDeadline
                ? formatPersianDate(lableDeadline)
                : "مهلت انجام پروژه"
            }
            value={deadline}
            onChange={(newValue) => {
              setProjectData({
                ...projectData,
                deadline: newValue,
              });
            }}
            slotProps={{
              textField: {
                fullWidth: true,
                name: "deadline",

                dir: "rtl",
                className:
                  "[&_.MuiInputAdornment-root]:order-first [&_.MuiInputAdornment-root]:ml-2 [&_.MuiInputAdornment-root]:mr-0",
              },
            }}
          />
        </LocalizationProvider>
        {/* ددلاین */}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {zod && zod?.projectName?.[0] && (
          <p className="text-red-500 text-sm mt-2">{zod.projectName[0]}</p>
        )}
        {zod && zod?.deadline?.[0] && (
          <p className="text-red-500 text-sm mt-2">{zod.deadline[0]}</p>
        )}
      </div>

      {/* توضیحات */}
      <div className="mt-6">
        <TextField
          name="description"
          label="توضیحات پروژه"
          value={description}
          onChange={(e) => {
            setProjectData({
              ...projectData,
              description: e.target.value,
            });
          }}
          multiline
          rows={5}
          fullWidth
        />
      </div>
    </>
  );
}
