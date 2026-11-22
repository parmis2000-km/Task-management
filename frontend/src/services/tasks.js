import {
  TaskNoteSchema,
  TaskProgressSchema,
  TaskStatusSchema,
} from "../schemas/oneTaskSchema";

// admin:

// admin see all tasks
export default async function gettasks() {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/tasks`,
    {
      credentials: "include",
    },
  );

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "خطا در دریافت کاربران");
  }
  return data;
}

// admin delete specific task
export async function deleteTask(taskId, toast) {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_ROUTE_STRING}/admin/tasks`,
      {
        method: "DELETE",
        credentials: "include",
        body: JSON.stringify({ taskId }),
      },
    );
    const js = await response.json();
    if (!response.ok) {
      throw new Error(js.message);
    }

    return js;
  } catch (error) {
    toast.error(error.message);
  }
}

// admin see one task details
export async function getOneTaskDetails(projectId, taskId) {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/projects/${projectId}/tasks/${taskId}`,
    {
      method: "GET",
      credentials: "include",
      headers: { "content-type": "application/json" },
    },
  );

  const js = await response.json();
  return js;
}




// user:

// user see their own tasks
export async function getUserTasks() {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/user/tasks`,
    {
      method: "GET",
      credentials: "include",
    },
  );
  const js = await response.json();
  if (!response.ok) {
    throw new Error(js.message);
  }
  return js;
}

// user see their own one specific task
export async function getOneTask(taskId) {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/user/tasks/${taskId}`,
    {
      method: "GET",
      credentials: "include",
    },
  );

  const js = await response.json();

  if (!response.ok) {
    throw new Error(js.message);
  }

  return js;
}

// user edit their own task status
export async function editTaskStatus(taskId, formData) {
  const status = formData.get("status");
  const showInDashboard = formData.get("showInDashboard") ? true : false;
  console.log("showInDashboard:" , showInDashboard);
  
  const parsedData = TaskStatusSchema.safeParse({ status , showInDashboard });
  if (!parsedData.success) {
    console.log("parsedData error:" , parsedData);
    throw new Error("خطا");
  }
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/user/tasks/${taskId}`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsedData.data),
    },
  );

  const js = await response.json();
  if (!response.ok) {
    throw new Error(js.message);
  }

  return js;
}

// user edit their own task progress
export async function editTaskProgress(taskId, formData) {
  const taskProgress = Number(formData.get("taskProgress"));

  const parsedData = TaskProgressSchema.safeParse({ taskProgress });
  if (!parsedData.success) {
    console.log("parsedData error");
    throw new Error("خطا");
  }
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/user/tasks/${taskId}`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsedData.data),
    },
  );

  const js = await response.json();
  if (!response.ok) {
    throw new Error(js.message);
  }

  return js;
}

// user edit their own task note
export async function editTaskNote(formData, taskId) {
  const taskNote = formData.get("taskNote");
  const parsedData = TaskNoteSchema.safeParse({ taskNote });
  if (!parsedData.success) {
    console.log("parsedData error");
    throw new Error(parsedData.error);
  }
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/user/tasks/${taskId}`,
    {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsedData.data),
    },
  );
  const js = await response.json();
  if (!response.ok) {
    throw new Error(js.message);
  }
  return js;
}
