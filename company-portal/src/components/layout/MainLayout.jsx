import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function MainLayout() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="ml-64 w-full">

        <Navbar />

        <div className="p-8 bg-slate-100 min-h-screen">

          <Outlet />

        </div>

      </div>

    </div>
  );
}

export default MainLayout;