// done

import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import { ChevronDown, MessageSquareText } from "lucide-react";
import DevelopmentPlaceholder from "../../progressing/progressingPlaceholder";

export default function PrivateNotes({messages}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-5">
        <div className="flex items-center gap-2">
          <MessageSquareText size={19} className="shrink-0 text-indigo-600" />

          <h2 className="font-bold text-gray-900">پیام‌های رئیس</h2>
        </div>

        <span className="shrink-0 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
          {messages.length} از ۳
        </span>
      </div>

      {/* Messages */}
      <DevelopmentPlaceholder/>
      {/* {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-10 text-center sm:py-12">
          <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
            <MessageSquareText size={25} />
          </div>

          <h3 className="font-semibold text-gray-700">
            هنوز پیامی دریافت نکرده‌اید
          </h3>

          <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
            در حال حاضر پیامی از طرف رئیس برای شما ثبت نشده است.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {messages.map((message, index) => (
            <Accordion
              key={message.id}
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
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <MessageSquareText size={17} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {message.title}
                    </p>

                    <span className="shrink-0 text-xs text-gray-400">
                      {message.date}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-xs leading-5 text-gray-500">
                    {message.text}
                  </p>
                </div>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  px: { xs: 4, sm: 16 },
                  pt: 0,
                  pb: 3,
                }}
              >
                <p className="whitespace-pre-wrap wrap-break-word text-sm leading-7 text-gray-600">
                  {message.text}
                </p>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      )} */}
    </section>
  );
}
