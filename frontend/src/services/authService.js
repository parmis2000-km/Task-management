import { SignInSchema, SignUpSchema } from "../schemas/authSchema";

// users sign in
export async function signIn(formData, setZod) {
  const parsedData = SignInSchema.safeParse(Object.fromEntries(formData));

  if (!parsedData.success) {
    setZod(parsedData.error.flatten().fieldErrors);

    throw parsedData.error;
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/sign-in`,
    {
      method: "POST",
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

// users sign up
export async function signUp(formData, setZod) {
  const parsedData = SignUpSchema.safeParse(Object.fromEntries(formData));

  if (!parsedData.success) {
    setZod(parsedData.error.flatten().fieldErrors);

    throw parsedData.error;
  }
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/sign-up`,
    {
      method: "POST",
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

// user / admin sign out
export async function signOut(toast) {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_ROUTE_STRING}/sign-out`,
      {
        method: "DELETE",
        credentials: "include",
      },
    );
    if (!response.ok) {
      throw new Error();
    }
    const js = response.json();
    return js;
  } catch (error) {
    console.log("error in sign out:" , error);
    
    toast.error("خطا در خروج");
  }
}
