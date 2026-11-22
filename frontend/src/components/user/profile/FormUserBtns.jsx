// done

import { Button } from "@mui/material";
import { Loader, Save, X } from "lucide-react";

export default function FormUserBtns({ onCancle, isPending }) {
  return (
    <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 bg-gray-50/50 p-5 sm:p-6">
      <Button
        type="button"
        variant="outlined"
        onClick={onCancle}
        className="rounded-[9px]"
        disabled={isPending}
      >
        <span className="flex items-center gap-2">
          <X size={17} />
          انصراف
        </span>
      </Button>

      <Button
        type="submit"
        variant="contained"
        className="rounded-[9px] shadow-none"
        disabled={isPending}
      >
        <div className="flex items-center justify-center w-27">
          {isPending ? (
            <Loader className="animate-spin" size={20} />
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Save size={17} />
              ذخیره تغییرات
            </span>
          )}
        </div>
      </Button>
    </div>
  );
}
