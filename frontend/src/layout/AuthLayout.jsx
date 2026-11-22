import { Outlet } from "react-router-dom";
import AuthHeader from "../components/auth/AuthHeader";

export default function AuthLayout() {
    return <>
    <AuthHeader/>
    <Outlet/>
    </>
}