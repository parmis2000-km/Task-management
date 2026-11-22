// done

import AddTaskOutlinedIcon from "@mui/icons-material/AddTaskOutlined";
import TasksHeader from "./TasksHeader";
import TaskAssigneeData from "./TaskAssigneeData";
import TaskStatus from "./TaskStatus";
import TaskBtns from "./TaskBtns";

export default function ProjectTasks({
  projectId,
  tasks,
  setOpenTaskDialog,
  zod,
  setProjectData,
  mode,
}) {
  return (
    <>
      <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 md:p-8">
        <TasksHeader setOpenTaskDialog={setOpenTaskDialog} />

        {/* لیست وظیفه‌ها */}
        <div className="space-y-3">
          {!tasks || tasks.length === 0 ? (
            <div className="px-5 py-8 text-center">
              <AddTaskOutlinedIcon className="text-gray-400" fontSize="large" />

              <p className="mt-3 text-sm font-medium text-gray-600">
                هنوز وظیفه‌ای اضافه نشده
              </p>
            </div>
          ) : (
            tasks.map((t, i) => {
              return (
                <div
                  key={i}
                  className="flex flex-col gap-4 rounded-xl border border-gray-200 p-4 transition-colors hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <TaskAssigneeData t={t} />

                  <div className="flex flex-col items-center justify-center gap-2 sm:flex-row ">
                    <TaskStatus t={t} />

                    <TaskBtns
                      mode={mode}
                      i={i}
                      t={t}
                      projectId={projectId}
                      setProjectData={setProjectData}
                    />
                  </div>
                </div>
              );
            })
          )}

          {zod && zod?.task?.[0] && (
            <p className="text-red-500 text-sm mt-2">{zod?.task?.[0]}</p>
          )}
        </div>
      </section>
      {zod && zod?.taskMember?.[0] && (
        <p className="text-red-500 text-sm mt-2">
          پر کردن این بخش الزامیست، حداقل یک وظیفه وارد نمایید.
        </p>
      )}
    </>
  );
}
