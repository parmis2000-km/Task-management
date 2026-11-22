import { userSchema } from "../schemas/editProfileSchema";

export async function editUserProfile(state , setZod) {

  const parsedData = userSchema.safeParse(state);


  if (!parsedData.success) {
    console.log("parsedData error:", parsedData.error.flatten().fieldErrors);

    setZod({ ...parsedData.error.flatten().fieldErrors });
    return;
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/user`,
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


export async function getUserProfile() {
  const response = await fetch(
        `${import.meta.env.VITE_API_ROUTE_STRING}/user`,
        {
          method: "GET",
          credentials: "include",
        },
      );

      const js = await response.json();

      return js;
}
