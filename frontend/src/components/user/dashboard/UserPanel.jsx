import LatestProject from "./LatestProject";
import PublicNotes from "./PublicNotes";
import { useQuery } from "@tanstack/react-query";
import PrivateNotes from "./PrivateNotes";
import { userGetPublicNotes } from "../../../services/notes";
import { getUserLatestProject } from "../../../services/projects";

export default function UserPanel() {
  const { data: publicNote } = useQuery({
    queryKey: ["publicNote"],
    queryFn: userGetPublicNotes,
  });

  const { data: project } = useQuery({
    queryKey: ["latestProject"],
    queryFn: getUserLatestProject,
  });
 
  const messages = [
    {
      id: 1,
      type: "personal",
      title: "پیام برای شما",
      text: "لطفاً وظیفه طراحی داشبورد را تا پایان هفته تکمیل کنید.",
      date: "امروز",
    },
    {
      id: 2,
      type: "general",
      title: "اطلاعیه عمومی",
      text: "جلسه هفتگی تیم روز شنبه ساعت ۱۰ برگزار خواهد شد.",
      date: "دیروز",
    },
    {
      id: 3,
      type: "personal",
      title: "پیام برای شما",
      text: "گزارش پیشرفت وظیفه‌های این هفته بررسی شد.",
      date: "۱۴۰۵/۰۶/۳۰",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-gray-900">داشبورد</h1>

        <p className="mt-1 text-sm text-gray-500">
          خلاصه‌ای از وضعیت پروژه‌ها، وظیفه‌ها و پیام‌های شما
        </p>
      </div>

      {/* Latest Project */}

      <LatestProject latestProject={project?.targetProject} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Public Notes */}

        <PublicNotes notes={publicNote?.notes} />

        {/* Manager Messages */}
        <PrivateNotes messages={messages} />
      </div>
    </div>
  );
}
