// done

import { useState } from "react";

import TaskHeader from "./TaskHeader";
import TaskDescription from "./TaskDescription";
import TaskProgress from "./TaskProgress";
import TaskNote from "./TaskNote";
import TaskInfo from "./TaskInfo";
import TaskStatus from "./TaskStatus";

export default function TaskDetails({oneTask , project, taskId , userPersonalNote}) {
 
  const [status, setStatus] = useState(() => (oneTask.status));
  const [showInDashboard, setShowInDashboard] = useState(() => (oneTask.showInDashboard));
  const [progress, setProgress] = useState(() => (oneTask.taskProgress));
  const [note, setNote] = useState(() => (userPersonalNote?.[0]?.taskNote ?? ""));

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
