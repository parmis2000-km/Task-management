import { Outlet } from "react-router-dom";
import HomeHeader from "../components/home/HomeHeader";

export default function HomeLayout() {
    return <>
     <HomeHeader/>
     <Outlet/>
    </>
}