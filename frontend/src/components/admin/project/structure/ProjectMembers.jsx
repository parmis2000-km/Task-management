// done

import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

export default function ProjectMembers({ users, zod, members, setProjectData , create , currentUser}) {
  return (
    <>
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">اعضای پروژه</h2>

          {!create ? (
            <p className="mt-1 text-sm text-gray-500">
              اعضای فعال در این پروژه را مدیریت کنید.
            </p>
          ) : (
            <p className="mt-1 text-sm text-gray-500">
             {create}
            </p>
          )}
        </div>

        <FormControl fullWidth>
          <InputLabel>انتخاب اعضا</InputLabel>

          <Select
            name="members"
            multiple
            label="انتخاب اعضا"
            value={Array.isArray(members) ? members : currentUser ?? []}
            onChange={(e) =>
              setProjectData((prev) => ({
                ...prev,
                members: Array.isArray(e.target.value) ? e.target.value : [],
              }))
            }
          >
            {users &&
              users.usersList.length > 0 &&
              users.usersList.map((u) => {
                return (
                  <MenuItem key={u._id.toString()} value={u._id.toString()}>
                    {u.firstName} {u.lastName}
                  </MenuItem>
                );
              })}
          </Select>
        </FormControl>
      </div>
      {zod && zod?.members?.[0] && (
        <p className="text-red-500 text-sm mt-2">{zod.members[0]}</p>
      )}
    </>
  );
}
