// done

import { Divider } from "@mui/material";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalali";

import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getUsers } from "../../../services/users";
import Loading from "../../common/Loading";
import Error from "../../common/Error";

import ProjectData from "./common/ProjectData";

import ProjectMembers from "./common/ProjectMembers";
import ProjectTasks from "./common/tasks/ProjectTasks";
import ProjectDialog from "./common/ProjectDialog";
import ProjectButtons from "./common/ProjectButtons";

import ProjectHeader from "./common/ProjectHeader";
import { toast } from "react-toastify";
import { editOneProject, getOneProject } from "../../../services/projects";

export default function EditFormPage() {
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
  const [initialProjectData, setInitialProjectData] = useState(null);
  const [zod, setZod] = useState({});
  const [openTaskDialog, setOpenTaskDialog] = useState(false);
  const formRef = useRef(null);
  const { projectId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isError, isPending } = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => getOneProject(projectId),
    enabled: !!projectId,
  });

  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });
  const selectedMembers =
    users?.usersList?.filter((user) =>
      members?.some((memberId) => memberId === user._id.toString()),
    ) ?? [];

  const dbuser = users?.usersList?.map((id) => id._id.toString());

  const currentUser = dbuser?.filter((i) =>
    data?.oneProject?.members?.includes(i),
  );

  const { mutate, isPending: mutatePending } = useMutation({
    mutationKey: ["editProject"],
    mutationFn: () => editOneProject(projectId, projectData, setZod, initialProjectData),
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

  useEffect(() => {
    if (!isPending && !isError && !data) {
      navigate("/admin/projects");
    }
    if (data?.oneProject) {
      const dataDeadline = data.oneProject.deadline
        ? new Date(data.oneProject.deadline)
        : null;

      setProjectData({
        ...data.oneProject,
        deadline: dataDeadline,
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

      setInitialProjectData({
        ...data?.oneProject,
        deadline: dataDeadline,
      });
    }
  }, [isPending, isError, navigate, data]);

  if (isPending) {
    return <Loading />;
  }

  if (isError) {
    return <Error />;
  }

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
