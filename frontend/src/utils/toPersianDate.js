import { format } from "date-fns-jalali";
import { faIR } from "date-fns-jalali/locale";
import { ToPersianDigits } from "./toPersianDigits";


export const formatPersianDate = (date) => {
  if (!date) return "";

  const formattedDate = format(date, "yyyy/MM/dd", {
    locale: faIR,
  });

  return ToPersianDigits(formattedDate);
};