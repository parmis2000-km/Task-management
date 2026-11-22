// done

import { Button } from "@mui/material";
import AddTaskOutlinedIcon from "@mui/icons-material/AddTaskOutlined";

export default function TasksHeader({ setOpenTaskDialog }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">وظیفه‌های پروژه</h2>

        <p className="mt-1 text-sm text-gray-500">
          وظیفه‌های مربوط به این پروژه را مدیریت کنید.
        </p>
      </div>

      <Button
        type="button"
        variant="outlined"
        className="flex justify-center items-center gap-1 px-3!"
      >
        <AddTaskOutlinedIcon fontSize="small" />

        <span
          onClick={() => {
            setOpenTaskDialog(true);
          }}
        >
          افزودن وظیفه
        </span>
      </Button>
    </div>
  );
}
