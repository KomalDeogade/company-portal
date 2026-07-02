import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import ManagerDashboard from "../pages/Manager/ManagerDashboard";
import EmployeeDashboard from "../pages/Employee/EmployeeDashboard";
import Users from "../pages/Users/User";
import Roles from "../pages/Roles/Roles";
import Tokens from "../pages/Tokens/Tokens";
import Profile from "../pages/Profile/Profile";
import NotFound from "../pages/NotFound/NotFound";

// Layout
import MainLayout from "../components/layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

const ThreeDViewer = lazy(() => import("../modules/ThreeDViewer"));

function RouteLoader() {
  return (
    <div className="bg-white rounded-xl shadow p-6 text-slate-500">
      Loading module...
    </div>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/" element={<Login />} />

        {/* Dashboard Layout */}
        <Route
          element={(
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          )}
        >

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/admin" element={<AdminDashboard />} />

          <Route path="/manager" element={<ManagerDashboard />} />

          <Route path="/employee" element={<EmployeeDashboard />} />

          <Route path="/users" element={<Users />} />

          <Route path="/roles" element={<Roles />} />

          <Route path="/tokens" element={<Tokens />} />

          <Route path="/profile" element={<Profile />} />

          <Route
            path="/3d-viewer"
            element={(
              <Suspense fallback={<RouteLoader />}>
                <ThreeDViewer />
              </Suspense>
            )}
          />

        </Route>

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
