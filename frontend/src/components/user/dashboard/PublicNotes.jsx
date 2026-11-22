// done

import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import { ChevronDown, Pencil } from "lucide-react";

export default function PublicNotes({notes}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-5">
        <div className="flex items-center gap-2">
          <Pencil size={19} className="shrink-0 text-indigo-600" />

          <h2 className="font-bold text-gray-900">اطلاعیه‌های مدیر</h2>
        </div>

        <span className="shrink-0 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
          {notes?.length} اطلاعیه
        </span>
      </div>

      {notes?.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-10 text-center sm:py-12">
          <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
            <Pencil size={24} />
          </div>

          <h3 className="font-semibold text-gray-700">
            هنوز اطلاعیه ای ثبت نشده است
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            در حال حاضر اطلاعیه عمومی برای شما وجود ندارد.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {notes?.map((note, index) => (
            <Accordion
              key={note._id.toString()}
              disableGutters
              elevation={0}
              sx={{
                "&:before": { display: "none" },
                "&.Mui-expanded": { margin: 0 },
              }}
            >
              <AccordionSummary
                expandIcon={<ChevronDown size={18} className="text-gray-400" />}
                sx={{
                  minHeight: "unset",
                  px: { xs: 2.5, sm: 5 },
                  py: 1,
                  "& .MuiAccordionSummary-content": {
                    my: 1.5,
                    minWidth: 0,
                    alignItems: "center",
                    gap: 3,
                  },
                  "& .MuiAccordionSummary-content.Mui-expanded": {
                    my: 1.5,
                  },
                }}
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-sm font-semibold text-indigo-600">
                  {index + 1}
                </span>

                <p className="min-w-0 max-w-67.5 flex-1 truncate line-clamp-1 text-sm leading-6 text-gray-600">
                  {note.message}
                </p>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  px: { xs: 4, sm: 16 },
                  pt: 0,
                  pb: 3,
                }}
              >
                <p className="whitespace-pre-wrap wrap-break-word text-sm leading-7 text-gray-800">
                  {note.message}
                </p>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      )}
    </section>
  );
}
