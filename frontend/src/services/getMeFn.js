export async function getme() {
  const response = await fetch(`${import.meta.env.VITE_API_ROUTE_STRING}/me`, {
    credentials: "include",
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message);
  }
  return data;
}
