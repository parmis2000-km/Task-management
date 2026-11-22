import z, { boolean, number, object, string } from "zod";

export const TaskStatusSchema = object({
  status: z.enum(["not_started", "progressing", "completed", "dropped"]).optional(),
   showInDashboard: boolean().optional()
});

export const TaskProgressSchema = object({
  taskProgress: number().int().min(0).max(100).optional(),
});
