// done

import { Divider } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalali";
import { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ProjectData from "../structure/ProjectData";
import ProjectMembers from "../structure/ProjectMembers";
import ProjectTasks from "../structure/tasks/ProjectTasks";
import ProjectDialog from "../structure/ProjectDialog";
import ProjectButtons from "../structure/ProjectButtons";
import ProjectHeader from "../structure/ProjectHeader";
import { toast } from "react-toastify";
import { editOneProject } from "../../../../services/projects";

export default function EditFormPage({
  users,
  data,
  isPending,
  selectedMembers,
  currentUser,
  
}) {
  console.log("edit form page:");

  const [projectData, setProjectData] = useState(() => ({
    projectName: data.oneProject.projectName,

    description: data.oneProject.description,
    members: data.oneProject.members,
    task: data.oneProject.task,

    deadline: data.oneProject.deadline
      ? new Date(data.oneProject.deadline)
      : null,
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
  }));
  const { projectName, deadline, description, members, task, newTask } =
    projectData;
  const initialProjectData = {
    ...data?.oneProject,
    deadline: data.oneProject.deadline
      ? new Date(data.oneProject.deadline)
      : null,
  };
  const [zod, setZod] = useState({});
  const [openTaskDialog, setOpenTaskDialog] = useState(false);
  const formRef = useRef(null);
  const { projectId } = useParams();

  const queryClient = useQueryClient();

  const { mutate, isPending: mutatePending } = useMutation({
    mutationKey: ["editProject"],
    mutationFn: () =>
      editOneProject(projectId, projectData, setZod, initialProjectData),
    onSuccess: (data) => {
      setZod({});
      queryClient.invalidateQueries({
        queryKey: ["project", projectId],
      });

      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
      if (data.modifiedCount) {
        toast.info(data.message);
      } else {
        toast.success(data.message);
      }
    },
  });

  return (
    <LocalizationProvider dateAdapter={AdapterDateFnsJalali}>
      <div className="mx-auto w-full max-w-6xl py-20">
        <ProjectHeader
          mode={"edit"}
          initialProjectData={initialProjectData}
          projectId={projectId}
        />

        <form action={mutate}>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 md:p-8">
            <ProjectData
              zod={zod}
              deadline={deadline}
              lableDeadline={deadline}
              description={description}
              projectData={projectData}
              projectName={projectName}
              setProjectData={setProjectData}
            />

            <Divider className="my-8!" />
            <ProjectMembers
              zod={zod}
              currentUser={currentUser}
              members={members}
              setProjectData={setProjectData}
              users={users}
            />

            <Divider className="my-8!" />
            <ProjectTasks
              zod={zod}
              projectId={projectId}
              setOpenTaskDialog={setOpenTaskDialog}
              tasks={task}
              setProjectData={setProjectData}
              mode={"edit"}
            />

            <div className="p-4">
              <ProjectButtons
                setZod={setZod}
                mode={"edit"}
                formRef={formRef}
                projectData={projectData}
                setProjectData={setProjectData}
                initialProjectData={initialProjectData}
                mutatePending={mutatePending}
              />
            </div>
          </div>
        </form>

        <ProjectDialog
          setZod={setZod}
          openTaskDialog={openTaskDialog}
          setOpenTaskDialog={setOpenTaskDialog}
          isPending={isPending}
          newTask={newTask}
          selectedMembers={selectedMembers}
          setProjectData={setProjectData}
        />
      </div>
    </LocalizationProvider>
  );
}
