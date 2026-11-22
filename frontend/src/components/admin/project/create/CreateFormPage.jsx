// done

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { flattenError, ZodError } from "zod";

import { Divider } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalali";

import ProjectData from "../structure/ProjectData";
import ProjectMembers from "../structure/ProjectMembers";

import ProjectDialog from "../structure/ProjectDialog";
import ProjectButtons from "../structure/ProjectButtons";
import ProjectTasks from "../structure/tasks/ProjectTasks";
import ProjectHeader from "../structure/ProjectHeader";
import { getUsers } from "../../../../services/users";
import { postProject } from "../../../../services/projects";

export default function CreateFormPage() {
  const [projectData, setProjectData] = useState({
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
  const { projectName, deadline, description, members, task, newTask } =
    projectData;
  const [openTaskDialog, setOpenTaskDialog] = useState(false);
  const [zod, setZod] = useState({});
  const queryClient = useQueryClient();
  const formRef = useRef(null);
  const navigate = useNavigate();

  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const selectedMembers =
    users?.usersList?.filter((user) =>
      members?.some((memberId) => memberId === user._id.toString()),
    ) ?? [];

  const isUser = task
    .map((a) => a.assignedUser._id)
    .filter((u) => members.some((e) => e === u));

  const { mutate, isPending, error, isError } = useMutation({
    mutationKey: ["project"],
    mutationFn: () => postProject(projectData, setZod),
    onSuccess: (data) => {
      formRef.current?.reset();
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

      toast.success(data.message);
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
    onError: (error) => {
      if (error instanceof ZodError) {
        const errors = [];
        for (const key in flattenError(error).fieldErrors) {
          errors.push(...flattenError(error).fieldErrors[key]);
        }

        setZod(errors);
      }
    },
  });

  useEffect(() => {
    if (isError) {
      if (error?.redirectTo) {
        navigate(error.redirectTo);
      }
    }
  }, [isError, error, navigate]);

  return (
    <>
      <LocalizationProvider dateAdapter={AdapterDateFnsJalali}>
        <div className="mx-auto w-full max-w-4xl pt-20 mb-3">
          {/* Header */}

          <ProjectHeader mode={"create"} />

          <form
            action={mutate}
            ref={formRef}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8"
          >
            {/* اطلاعات پروژه */}
            <ProjectData
              deadline={deadline}
              description={description}
              projectData={projectData}
              projectName={projectName}
              setProjectData={setProjectData}
              zod={zod}
            />

            <Divider className="my-8!" />
            <ProjectMembers
              zod={zod}
              members={members}
              setProjectData={setProjectData}
              users={users}
              create={"اعضای پروژه را انتخاب کنید."}
            />

            <Divider className="my-8!" />
            <ProjectTasks
              setProjectData={setProjectData}
              setOpenTaskDialog={setOpenTaskDialog}
              tasks={task}
              zod={zod}
              isUser={isUser}
              mode={"create"}
              members={members}
            />

            <Divider className="my-8!" />

            {/* دکمه‌های فرم */}

            <ProjectButtons
              mode={"create"}
              formRef={formRef}
              mutatePending={isPending}
              projectData={projectData}
              setProjectData={setProjectData}
              setZod={setZod}
            />
          </form>

          {/* Popup افزودن وظیفه */}

          <ProjectDialog
            openTaskDialog={openTaskDialog}
            setOpenTaskDialog={setOpenTaskDialog}
            isPending={isPending}
            newTask={newTask}
            selectedMembers={selectedMembers}
            setProjectData={setProjectData}
            setZod={setZod}
          />
        </div>
      </LocalizationProvider>
    </>
  );
}
