// done

import { Button } from "@mui/material";
import { Loader } from "lucide-react";

export default function ProjectButtons({
  formRef,
  setProjectData,
  initialProjectData,
  projectData,
  mutatePending,
  mode,
  setZod,
}) {
  return (
    <div className="flex items-center justify-end gap-3">
      <Button
        disabled={mutatePending}
        onClick={() => {
          formRef.current?.reset();
          if (mode === "create") {
            setProjectData({
              projectName: "",
              deadline: null,
              description: "",
              members: [],
              task: [],
              newTask: {
                taskTitle: "",
                taskPriority: "medium",
                taskDescription: "",
                status: "not_started",
                assignedUser: {
                  _id: "",
                  firstName: "",
                  lastName: "",
                },
              },
            });
            setZod({});
          }
          if (mode === "edit") {
            setProjectData(initialProjectData);
            setZod({});
          }
        }}
        type="button"
        variant="outlined"
        color="inherit"
        className="relative z-10 w-[71.74px]"
      >
        انصراف
      </Button>

      <Button
        disabled={mutatePending}
        type="submit"
        variant="contained"
        className="flex justify-center items-center w-[105.95px]"
        defaultValue={projectData}
      >
        {mutatePending ? (
          <Loader size={20} className="animate-spin" />
        ) : mode === "create" ? (
          "ایجاد پروژه"
        ) : (
          mode === "edit" && "ویرایش پروژه"
        )}
      </Button>
    </div>
  );
}
