import { Outlet } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Header from "../../components/header/Header";

export default function DashboardLayout() {
    return (
        <>
            <Header />
            <Sidebar />
            <Outlet />
        </>
    );
}

