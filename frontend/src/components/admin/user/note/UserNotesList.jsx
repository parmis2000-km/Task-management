// done

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Dialog,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import { useQuery } from "@tanstack/react-query";
import { formatPersianDate } from "../../../../utils/toPersianDate";
import NoteDeleteBtn from "./NoteDeleteBtn";
import Error from "../../../common/Error";
import { getUserNote } from "../../../../services/notes";

export default function UserNotesList({ open, setOpen, userId }) {
  const { data, isError } = useQuery({
    queryKey: ["privateNotes", userId],
    queryFn: () => getUserNote(userId),
  });

  if (isError) {
    return <Error />;
  }

  return (
    <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
      <DialogTitle>پیام ها</DialogTitle>

      <DialogContent>
        <div className="space-y-3 ">
          {data?.notes?.length > 0 ? (
            data.notes.map((note) => {
              return (
                <Accordion
                  key={note._id.toString()}
                  disableGutters
                  elevation={0}
                  className="rounded-xl! border! border-gray-200!"
                  sx={{
                    "&.MuiAccordion-root::before": {
                      display: "none",
                    },

                    "&.MuiAccordion-root:not(:first-of-type)": {
                      borderTop: "none important!",
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    className="min-h-14!"
                  >
                    <p className="line-clamp-1 text-sm text-gray-700">
                      {note.message}
                    </p>
                  </AccordionSummary>

                  <AccordionDetails>
                    <div className="space-y-4">
                      <p className="text-sm leading-7 text-gray-700">
                        {note.message}
                      </p>

                      <div className="flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-xs text-gray-500">
                          تاریخ ایجاد: {formatPersianDate(note.createdAt)}
                        </span>

                        <NoteDeleteBtn userId={userId} note={note} />
                      </div>
                    </div>
                  </AccordionDetails>
                </Accordion>
              );
            })
          ) : (
            <p className="py-8 text-center text-sm text-gray-500">
              پیامی جهت نمایش وجود ندارد.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
