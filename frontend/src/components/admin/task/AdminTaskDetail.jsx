// done


import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import TaskHeader from "./TaskHeader";
import TaskInfo from "./TaskInfo";
import TaskProject from "./TaskProject";
import TaskChart from "./TaskChart";
import Loading from "../../common/Loading";
import { getOneTaskDetails } from "../../../services/tasks";
import Error from "../../common/Error";

export default function AdminTaskDetail() {
  const { projectId, taskId } = useParams();

  const { data, isPending, isError } = useQuery({
    queryKey: ["task"],
    queryFn: () => getOneTaskDetails(projectId, taskId),
  });

  if (isPending) {
    return <Loading />;
  }

  if (isError) {
    return <Error />;
  }

  return (
    <>
      <div className="mx-auto w-full max-w-6xl py-20">
        {/* Header */}

        <TaskHeader data={data} projectId={projectId} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-5 lg:col-span-2">
            {/* Task Information */}

            <TaskInfo data={data} />

            {/* Project */}

            <TaskProject data={data} projectId={projectId} />
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Progress */}

            <TaskChart
              progress={data?.task?.taskProgress}
              status={data?.task?.status}
            />
          </div>
        </div>
      </div>
    </>
  );
}
