import { Link } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaUserShield,
  FaKey,
  FaUserCircle,
  FaSignOutAlt,
  FaCube,
} from "react-icons/fa";
import useAuth from "../../hooks/useAuth";

function Sidebar() {
  const { logout } = useAuth();

  return (
    <div className="w-64 h-screen bg-slate-900 text-white fixed">

      <h1 className="text-2xl font-bold p-6 border-b border-slate-700">
        Company Portal
      </h1>

      <nav className="flex flex-col mt-6">

        <Link className="p-4 hover:bg-slate-700 flex gap-3" to="/dashboard">
          <FaHome /> Dashboard
        </Link>

        <Link className="p-4 hover:bg-slate-700 flex gap-3" to="/users">
          <FaUsers /> Users
        </Link>

        <Link className="p-4 hover:bg-slate-700 flex gap-3" to="/roles">
          <FaUserShield /> Roles
        </Link>

        <Link className="p-4 hover:bg-slate-700 flex gap-3" to="/tokens">
          <FaKey /> Tokens
        </Link>

        <Link className="p-4 hover:bg-slate-700 flex gap-3" to="/3d-viewer">
          <FaCube /> 3D Viewer
        </Link>

        <Link className="p-4 hover:bg-slate-700 flex gap-3" to="/profile">
          <FaUserCircle /> Profile
        </Link>

        <button
          type="button"
          className="p-4 hover:bg-red-600 flex gap-3 mt-auto text-left"
          onClick={logout}
        >
          <FaSignOutAlt /> Logout
        </button>

      </nav>

    </div>
  );
}

export default Sidebar;
