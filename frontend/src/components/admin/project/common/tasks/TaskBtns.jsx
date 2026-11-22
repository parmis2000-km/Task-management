// done

import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

export default function TaskBtns({ projectId, setProjectData, i , mode, t}) {
  return (
    <div className={` flex  items-center gap-1 ${mode !== "edit" ? "w-16! justify-between" : "w-full justify-center"}`}>
      {mode === "edit" && <Link
        className="w-1/2! max-w-16"
        to={`/admin/projects/${projectId}/tasks/${t._id?.toString()}`}
      >
        <Button
          type="button"
          size="small"
          variant="outlined"
          className="border-blue-600! text-blue-600! rounded-lg!"
        >
          <VisibilityOutlinedIcon />
        </Button>
      </Link>}
      

      <Button
        onClick={() => {
          setProjectData((prev) => ({
            ...prev,
            task: prev.task.filter((_, taskIndex) => taskIndex !== i),
          }));
        }}
        type="button"
        variant="outlined"
        size="small"
        color="error"
        className="w-full! border-red-600! text-red-600! sm:w-auto!  rounded-lg! flex justify-center items-center"
      >
        <DeleteOutlineRoundedIcon />
      </Button>
    </div>
  );
}
