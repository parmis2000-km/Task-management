import { Button, Divider, IconButton } from "@mui/material";

import {
  ArrowBackRounded,
  CalendarMonthOutlined,
  CheckCircleOutlineRounded,
  
  FolderOutlined,
  MoreVertRounded,

  TaskAltRounded,
  TrendingUpRounded,
  WarningAmberRounded,

} from "@mui/icons-material";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import { getAllProjects } from "../../services/projects";
import Loading from "../common/Loading";
import Error from "../common/Error";
import DashboardHeader from "./dashboard/DashboardHeader";
import OverviewCards from "./dashboard/OverviewCards";
import LatestProject from "./dashboard/LatestProject";
import LatestTask from "./dashboard/LatestTask";
import ProjectChart from "./dashboard/ProjectChart";
import UsersList from "./dashboard/UsersList";
import UserChart from "./dashboard/UserChart";
import DevelopmentPlaceholder from "../progressing/progressingPlaceholder";

export default function AdminDashboard() {
  const {data , isPending , isError} = useQuery({
    queryKey: ["projects"],
    queryFn: getAllProjects,

  })

  if (isPending) {
    return <Loading/>
  }

  if (isError) {
    return <Error/>
  }



  

  const projectStats = [
    {
      name: "انجام شده",
      value: 12,
    },
    {
      name: "در حال انجام",
      value: 7,
    },
    {
      name: "دراپ شده",
      value: 3,
    },
  ];

  const userPerformance = [
    {
      name: "سارا",
      completed: 18,
      dropped: 2,
    },
    {
      name: "علی",
      completed: 14,
      dropped: 4,
    },
    {
      name: "مریم",
      completed: 11,
      dropped: 3,
    },
    {
      name: "رضا",
      completed: 8,
      dropped: 5,
    },
  ];

  const users = [
    {
      id: 1,
      name: "سارا محمدی",
      role: "کاربر",
      completed: 18,
      active: 4,
      status: "فعال",
    },
    {
      id: 2,
      name: "علی رضایی",
      role: "کاربر",
      completed: 14,
      active: 3,
      status: "فعال",
    },
    {
      id: 3,
      name: "مریم احمدی",
      role: "کاربر",
      completed: 11,
      active: 2,
      status: "فعال",
    },
    {
      id: 4,
      name: "رضا کریمی",
      role: "کاربر",
      completed: 8,
      active: 1,
      status: "غیرفعال",
    },
  ];

  const latestProject = {
    name: "طراحی وب‌سایت فروشگاهی",
    description: "طراحی و پیاده‌سازی نسخه جدید وب‌سایت فروشگاهی.",
    deadline: "۳۰ شهریور ۱۴۰۵",
    tasks: 12,
    completedTasks: 8,
    status: "در حال انجام",
  };

  const latestTask = {
    title: "پیاده‌سازی صفحه پرداخت",
    project: "وب‌سایت فروشگاهی",
    assignee: "سارا محمدی",
    deadline: "۲۵ شهریور ۱۴۰۵",
    priority: "بالا",
    status: "در حال انجام",
  };



  const totalProjects = projectStats.reduce(
    (total, item) => total + item.value,
    0,
  );

 

  

  return (
    <div className="mx-auto w-full max-w-7xl py-20">
      {/* Header */}
      
      <DashboardHeader/>

      {/* Overview Cards */}
    <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
  <OverviewCards data={data}/>
    </section>
    
      <DevelopmentPlaceholder title="سایر بخش های این صفحه، در حال توسعه میباشد."/>
  

      {/* Latest Project + Latest Task */}
      <section className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Latest Project */}
        
        {/* <LatestProject latestProject={latestProject}/> */}

        {/* Latest Task */}
       
        {/* <LatestTask latestTask={latestTask}/> */}
      </section>

      {/* Project Chart + User List */}
      <section className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Project Chart */}
        
        {/* <ProjectChart data={data} projectStats={projectStats}/> */}

        {/* Users */}
        
        {/* <UsersList users={users}/> */}
      </section>

      {/* User Performance Chart */}
      
      {/* <UserChart userPerformance={userPerformance}/> */}
    </div>
  );
}
