import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Header from "./Header";
import AdminSidebar from "./admin/AdminSideBar";

export default function DashboardLayout() {
  const { user } = useContext(UserContext);

  return (
    <>
      <Header />

      <div className="dashboard-layout">
        {user?.role === "ADMIN" ? <AdminSidebar /> : null}

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </>
  );
}