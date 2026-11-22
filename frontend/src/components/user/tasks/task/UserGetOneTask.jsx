import { useParams } from "react-router-dom";
import TaskDetails from "./UserTasksDetail";
import { useQuery } from "@tanstack/react-query";
import { getOneTask } from "../../../../services/tasks";
import { getUserProfile } from "../../../../services/userService";
import Loading from "../../../common/Loading";
import Error from "../../../common/Error";
import NotFound from "../../../../pages/NotFound";

export default function UserGetOneTask() {
  const { taskId } = useParams();
  const { data, isPending, isError } = useQuery({
    queryKey: ["oneTask", taskId],
    queryFn: () => getOneTask(taskId),
  });

  const { data: user, isPending: userPending } = useQuery({
    queryKey: ["userProfile"],
    queryFn: getUserProfile,
  });

  const oneTask = data?.relatedProject
    ?.flatMap((project) => project.task)
    .find((task) => task._id?.toString() === taskId);


  const userPersonalNote = user?.user?.note?.filter(
    (u) => u.taskId?.toString() === taskId,
  );

  const project = data?.relatedProject?.filter((p) =>
    p.task.find((task) => task._id?.toString() === taskId),
  );

  if (isPending || userPending) {
    return <Loading />;
  }

  if (isError) {
    return <Error />;
  }

  if (!oneTask) {
  return <NotFound />;
}
  return <TaskDetails oneTask={oneTask} project={project} taskId={taskId} userPersonalNote={userPersonalNote}/>;
}
