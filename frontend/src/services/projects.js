import { createProject, editProject } from "../schemas/projectSchema";

// admin post projects
export async function postProject(projectData, setZod) {
  const createData = { ...projectData };
delete createData.newTask;

  const parsedData = createProject.safeParse(createData);

  if (!parsedData.success) {
    setZod({
      taskMember: parsedData.error.issues[0],
      ...parsedData.error.flatten().fieldErrors,
    });

    throw new Error(parsedData.error);
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/projects`,
    {
      credentials: "include",
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsedData.data),
    },
  );

  const js = await response.json();

  if (!response.ok) {
    const error = new Error(js.message);
    error.redirectTo = js.redirectTo;
    error.status = response.status;

    throw error;
  }
  return js;
}

// admin delete projects
export async function deleteProject(p, toast) {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_ROUTE_STRING}/admin/projects`,
      {
        method: "DELETE",
        credentials: "include",
        body: JSON.stringify({ p }),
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

// admin see all projects
export async function getAllProjects() {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/projects`,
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

// admin see one specific project
export async function getOneProject(projectId) {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/projects/${projectId}`,
    {
      credentials: "include",
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "خطا در دریافت اطلاعات");
  }
  return data;
}

// admin edit one specific project
export async function editOneProject(
  projectId,
  projectData,
  setZod,
  initialProjectData,
) {
  const editedData = { ...projectData };
  delete editedData.newTask;
  const initialData = initialProjectData;

  const deadLine = editedData.deadline
    ? editedData.deadline
    : initialData.deadline;

  const parsedData = editProject.safeParse({
    ...editedData,
    deadline: deadLine,
  });

  if (!parsedData.success) {
    setZod({
      taskMember: parsedData.error.issues[0],
      ...parsedData.error.flatten().fieldErrors,
    });
    throw new Error(parsedData.error);
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/projects/${projectId}`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsedData.data),
    },
  );

  const js = await response.json();

  if (!response.ok) {
    throw new Error(js.message);
  }
  return js;
}

// user see the project with showInDashboard = true
export async function getUserLatestProject() {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/user/projects`,
    {
      credentials: "include",
      method: "GET",
    },
  );
  const js = response.json();
  return js;
}
