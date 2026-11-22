// admin see a list of users
export async function getUsers() {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/users`,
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

// admin can delete user 
export async function deleteUserBtn(u) {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/users`,
    {
      method: "DELETE",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(u._id.toString()),
    },
  );
  const js = await response.json();
  if (!response.ok) {
    throw new Error(js.message);
  }
  return js;
}
