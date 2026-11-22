// done

import {
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Loader } from "lucide-react";
import { useState } from "react";
import { taskSchema } from "../../../../schemas/projectSchema";

export default function ProjectDialog({
  openTaskDialog,
  setOpenTaskDialog,

  newTask,
  setProjectData,
  isPending,
  selectedMembers,
  setZod,
}) {
  const [taskErrors, setTaskErrors] = useState({});

  return (
    <Dialog
      open={openTaskDialog}
      onClose={() => setOpenTaskDialog(false)}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>افزودن وظیفه</DialogTitle>

      <DialogContent>
        <div className="mt-2 flex flex-col gap-5">
          {/* عنوان + اولویت */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <TextField
              name="taskTitle"
              value={newTask?.taskTitle}
              onChange={(e) =>
                setProjectData((prev) => ({
                  ...prev,
                  newTask: {
                    ...prev.newTask,
                    taskTitle: e.target.value,
                  },
                }))
              }
              label="عنوان وظیفه"
              placeholder="مثلاً طراحی صفحه ورود"
              fullWidth
              required
            />

            <FormControl fullWidth>
              <InputLabel>اولویت</InputLabel>

              <Select
                name="taskPriority"
                value={newTask?.taskPriority}
                onChange={(e) =>
                  setProjectData((prev) => ({
                    ...prev,
                    newTask: {
                      ...prev.newTask,
                      taskPriority: e.target.value,
                    },
                  }))
                }
                label="اولویت"
              >
                <MenuItem value="low">کم</MenuItem>
                <MenuItem value="medium">متوسط</MenuItem>
                <MenuItem value="high">زیاد</MenuItem>
              </Select>
            </FormControl>
          </div>

          {/* خطاهای عنوان + اولویت */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              {taskErrors?.taskTitle?.map((message, index) => (
                <p key={index} className="text-sm text-red-500">
                  {message}
                </p>
              ))}
            </div>

            <div>
              {taskErrors?.taskPriority?.map((message, index) => (
                <p key={index} className="text-sm text-red-500">
                  {message}
                </p>
              ))}
            </div>
          </div>

          {/* مسئول وظیفه */}
          <FormControl fullWidth required>
            <InputLabel>مسئول وظیفه</InputLabel>

            <Select
              name="assignedUser"
              value={newTask?.assignedUser?._id}
              onChange={(e) => {
                const selectedUser = selectedMembers?.find(
                  (user) => user._id.toString() === e.target.value,
                );
                setProjectData((prev) => ({
                  ...prev,
                  newTask: {
                    ...prev.newTask,
                    assignedUser: {
                      _id: selectedUser._id.toString(),
                      firstName: selectedUser.firstName,
                      lastName: selectedUser.lastName,
                    },
                  },
                }));
              }}
              label="مسئول وظیفه"
            >
              {selectedMembers && selectedMembers.length > 0 ? (
                selectedMembers?.map((user) => (
                  <MenuItem
                    key={user._id.toString()}
                    value={user._id.toString()}
                  >
                    {user.firstName} {user.lastName}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled value="">
                  لطفا ابتدا کاربران مسئول پروژه را انتخاب نمایید.
                </MenuItem>
              )}
            </Select>
          </FormControl>

          {/* خطای مسئول وظیفه */}
          <div>
            {taskErrors?.assignedUser && (
              <p className="text-sm text-red-500">
                {taskErrors.assignedUser?.[0]}
              </p>
            )}
          </div>

          {/* توضیحات وظیفه */}
          <TextField
            name="taskDescription"
            value={newTask?.taskDescription}
            onChange={(e) =>
              setProjectData((prev) => ({
                ...prev,
                newTask: {
                  ...prev.newTask,
                  taskDescription: e.target.value,
                },
              }))
            }
            label="توضیحات وظیفه"
            placeholder="توضیحات مربوط به وظیفه..."
            multiline
            rows={4}
            fullWidth
          />
        </div>
      </DialogContent>

      {/* دکمه‌های Popup */}
      <DialogActions className="px-6! pb-5!">
        <Button
          className="w-full! max-w-[108.5px]"
          type="button"
          color="inherit"
          onClick={() => {
            setProjectData((prev) => ({
              ...prev,
              newTask: {
                taskTitle: "",
                taskPriority: "medium",
                taskDescription: "",
                status: "not_started",
                assignedUser: {
                  _id: "",
                  firstName: "",
                  lastName: "",
                },
              },
            }));
            setOpenTaskDialog(false);
            setTaskErrors({});
          }}
        >
          خروج
        </Button>

        <Button
          className="w-full! max-w-[108.5px] ml-0! flex! items-center! justify-center!"
          type="button"
          variant="contained"
          onClick={() => {
            console.log("new task:", newTask);

            const result = taskSchema.safeParse({
              ...newTask,
              status: "not_started",
            });
            console.log("result:", result);
            if (!result.success) {
              setTaskErrors({
                assignedId: result.error.issues,
                ...result.error.flatten().fieldErrors,
              });
              return;
            }
            setOpenTaskDialog(true);
            console.log("result:", result.data);
            console.log("setProjectData:", typeof setProjectData);
            setProjectData((prev) => ({
              ...prev,
              task: [...prev.task, result.data],
              newTask: {
                taskTitle: "",
                taskPriority: "medium",
                taskDescription: "",
                status: "not_started",
                assignedUser: {
                  _id: "",
                  firstName: "",
                  lastName: "",
                },
              },
            }));

            setTaskErrors({});
            setZod({});
          }}
        >
          {isPending ? (
            <Loader size={20} className="animate-spin" />
          ) : (
            "افزودن وظیفه"
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
