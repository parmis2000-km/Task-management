import { PrivateNoteSchema, PublicNoteSchema } from "../schemas/notesSchema";

// admin delete private note of specific user
export async function deleteUserNote(userId, note) {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/users/${userId}`,
    {
      method: "DELETE",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(note._id.toString(), userId),
    },
  );
  const js = await response.json();
  if (!response.ok) {
    throw new Error(js.message);
  }
  return js;
}

// admin see private note of specific user
export async function getUserNote(userId) {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/users/${userId}`,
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

// admin post private note for specific user
export async function postUserNote(formData, setErr) {
  const privateNote = formData.get("privateNote");
  const userId = formData.get("userId");
  const parsedData = PrivateNoteSchema.safeParse({ privateNote, userId });
  if (!parsedData.success) {
    throw parsedData.error;
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/note`,
    {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsedData.data),
    },
  );

  const js = await response.json();

  if (!response.ok) {
    if (response.status === 409) {
      setErr(js.message);
      return;
    } else {
      throw new Error(js.message);
    }
  }

  return js;
}

// admin delete public notes
export async function deletePublicNote(note) {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/notes`,
    {
      method: "DELETE",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(note._id.toString()),
    },
  );
  const js = await response.json();
  if (!response.ok) {
    throw new Error(js.message);
  }
  return js;
}

// admin see public notes
export async function getPublicNotes() {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/notes`,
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

// admin post public notes
export async function postPublicNotes(formData, setErr) {
  const publicNote = formData.get("publicNote");
  const parsedData = PublicNoteSchema.safeParse({ publicNote });
  if (!parsedData.success) {
    throw parsedData.error;
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/admin/notes`,
    {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsedData.data),
    },
  );

  const js = await response.json();

  if (!response.ok) {
    if (response.status === 409) {
      setErr(js.message);
      return;
    } else {
      throw new Error(js.message);
    }
  }

  return js;
}

// user see public notes
export async function userGetPublicNotes() {
  const response = await fetch(
    `${import.meta.env.VITE_API_ROUTE_STRING}/user/notes`,
    {
      credentials: "include",
      method: "GET",
    },
  );
  const js = response.json();
  return js;
}
