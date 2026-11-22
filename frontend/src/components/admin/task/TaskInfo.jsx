// done

import TaskStatus from "./TaskStatus";
import TaskPriority from "./TaskPriority";
import TaskAssignee from "./TaskAssignee";

export default function TaskInfo({ data }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900">اطلاعات وظیفه</h2>

        <p className="mt-1 text-sm text-gray-500">
          اطلاعات کلی این وظیفه را مشاهده کنید.
        </p>
      </div>

      <div className="space-y-5">
        {/* Title */}
        <div>
          <p className="mb-2 text-sm font-medium text-gray-500">عنوان وظیفه</p>

          <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
            <p className="font-semibold text-gray-900">
              {data?.task.taskTitle}
            </p>
          </div>
        </div>

        {/* Description */}
        <div>
          <p className="mb-2 text-sm font-medium text-gray-500">
            توضیحات وظیفه
          </p>

          <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
            <p className="text-sm leading-7 text-gray-700">
              {data?.task.taskDescription
                ? data?.task.taskDescription
                : "توضیحاتی برای این وظیفه ثبت نشده است."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Status */}

          <TaskStatus data={data} />

          {/* Priority */}

          <TaskPriority data={data} />
        </div>

        {/* Assignee */}

        <TaskAssignee data={data} />
      </div>
    </section>
  );
}
