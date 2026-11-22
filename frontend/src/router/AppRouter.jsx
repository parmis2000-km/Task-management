import { Route, Routes } from "react-router-dom";
import Projects from "../pages/admin/Projects";
import Home from "../pages/Home";
import Signin from "../pages/auth/sign-in";
import Signup from "../pages/auth/sign-up";
import HomeLayout from "../layout/HomeLayout";
import Dashboard from "../pages/admin/Dashboard";
import ProjectDetails from "../pages/admin/ProjectDetails";
import Users from "../pages/admin/Users";
import UserDetails from "../pages/admin/UserDetails";
import Profile from "../pages/admin/Profile";
import TaskDetails from "../pages/admin/TaskDetails";
import AdminLayout from "../layout/AdminLayout";
import NotFound from "../pages/NotFound";
import ProtectedAdmin from "./ProtectedAdminRoute";
import ProtectedUser from "./ProtectedUserRoute";
import UserLayout from "../layout/UserLayout";

import Tasks from "../pages/user/Tasks";
import UserTaskDetails from "../pages/user/TaskDetails";

import UserPanel from "../components/user/dashboard/UserPanel";
import AuthLayout from "../layout/AuthLayout";
import UserGetProfile from "../components/user/profile/dataManagement/UserGetProfile";

export default function AppRouter() {
  return (
    <Routes>
      {/* صفحه اصلی */}
      <Route path="/" element={<HomeLayout />}>
        <Route index element={<Home />} />
      </Route>
      {/* ورود ثبت نام، بعدا براش لی اوت بزار */}

      <Route element={<AuthLayout />}>
        <Route path="/sign-in" element={<Signin />} />
        <Route path="/sign-up" element={<Signup />} />
      </Route>

      {/* ادمین */}
      <Route
        path="/admin"
        element={
          <ProtectedAdmin>
            <AdminLayout />
          </ProtectedAdmin>
        }
      >
        <Route index element={<Dashboard />} />

        <Route path="projects" element={<Projects />} />
        <Route path="projects/:projectId" element={<ProjectDetails />} />

        <Route path="users" element={<Users />} />
        <Route path="users/:userId" element={<UserDetails />} />

        <Route path="profile" element={<Profile />} />

        <Route
          path="projects/:projectId/tasks/:taskId"
          element={<TaskDetails />}
        />
      </Route>

      {/* یوزر */}
      <Route
        path="/user"
        element={
          <ProtectedUser>
            <UserLayout />
          </ProtectedUser>
        }
      >
        <Route index element={<UserPanel />} />

        <Route path="tasks" element={<Tasks />} />
        <Route path="tasks/:taskId" element={<UserTaskDetails />} />

        <Route path="profile" element={<UserGetProfile />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
