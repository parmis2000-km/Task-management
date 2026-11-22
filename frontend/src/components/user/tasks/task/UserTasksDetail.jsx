// done

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../../common/Loading";
import Error from "../../../common/Error";

import TaskHeader from "./TaskHeader";
import TaskDescription from "./TaskDescription";
import TaskProgress from "./TaskProgress";
import TaskNote from "./TaskNote";
import TaskInfo from "./TaskInfo";
import TaskStatus from "./TaskStatus";
import { getUserProfile } from "../../../../services/userService";
import { getOneTask } from "../../../../services/tasks";

export default function TaskDetails() {
  const { taskId } = useParams();
  const [status, setStatus] = useState("");
  const [showInDashboard, setShowInDashboard] = useState();
  const [progress, setProgress] = useState(0);
  const [note, setNote] = useState("");


  const { data, isPending, isError } = useQuery({
    queryKey: ["oneTask"],
    queryFn: () => getOneTask(taskId),
  });

  useEffect(() => {
    setShowInDashboard(data?.relatedProject?.[0].task[0]?.showInDashboard)
  } , [data])

  
  const { data: user, isPending: userPending } = useQuery({
    queryKey: ["oneUser"],
    queryFn: getUserProfile,
  });

  const project = data?.relatedProject?.filter((p) =>
    p.task.find((task) => task._id?.toString() === taskId),
  );

  const oneTask = data?.relatedProject
    ?.flatMap((project) => project.task)
    .find((task) => task._id === taskId);

  const userPersonalNote = user?.user?.note?.filter(
    (u) => u.taskId?.toString() === taskId,
  );

  useEffect(() => {
    if (oneTask?.status) {
      setStatus(oneTask.status);
    }
    if (oneTask?.taskProgress !== undefined) {
      setProgress(oneTask.taskProgress);
    }
    if (user?.user?.note) {
      setNote(userPersonalNote?.[0]?.taskNote ?? "");
    }
  }, [data, user]);

  if (isPending || userPending) {
    return <Loading />;
  }

  if (isError) {
    return <Error />;
  }

  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <TaskHeader oneTask={oneTask} project={project} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main */}
        <div className="space-y-6 lg:col-span-2">
          <TaskDescription task={oneTask} />

          <TaskProgress
            taskId={taskId}
            progress={progress}
            setProgress={setProgress}
          />

          <TaskNote note={note} setNote={setNote} taskId={taskId} />
        </div>

        {/* Sidebar info */}
        <div className="space-y-6">
          <TaskInfo project={project} oneTask={oneTask} />

          <TaskStatus
            status={status}
            setStatus={setStatus}
            taskId={taskId}
            setShowInDashboard={setShowInDashboard}
            showInDashboard={showInDashboard}
          />
        </div>
      </div>
    </div>
  );
}
