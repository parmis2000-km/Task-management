import { object, string } from "zod";

export const PublicNoteSchema = object({
  publicNote: string().min(1 , "لطفا پیام را وارد نمایید."),
});
export const PrivateNoteSchema = object({
  privateNote: string().min(1 , "لطفا پیام را وارد نمایید."),
    userId: string().nonempty()
});
