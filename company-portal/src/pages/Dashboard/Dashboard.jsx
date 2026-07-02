import { useCallback } from "react";
import {
  FaDatabase,
  FaFileUpload,
  FaServer,
  FaUserShield,
} from "react-icons/fa";

import PageState from "../../components/common/PageState";
import useApiResource from "../../hooks/useApiResource";
import dashboardService from "../../services/dashboardService";

function Dashboard() {
  const fetchSummary = useCallback(() => dashboardService.getSummary(), []);
  const { data: summary, error, loading } = useApiResource(fetchSummary);

  const cards = [
    {
      title: "Uploaded Models",
      value: summary?.totalUploadedModels ?? 0,
      icon: <FaFileUpload size={28} />,
      color: "bg-blue-600",
    },
    {
      title: "Storage Used",
      value: formatBytes(summary?.totalStorageBytes),
      icon: <FaDatabase size={28} />,
      color: "bg-green-600",
    },
    {
      title: "Assigned Roles",
      value: summary?.currentUserRoles ?? 0,
      icon: <FaUserShield size={28} />,
      color: "bg-purple-600",
    },
    {
      title: "Auth Provider",
      value: summary?.authenticationProvider || "Keycloak",
      icon: <FaServer size={28} />,
      color: "bg-slate-700",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-2">
          Enterprise identity and BIM model management overview
        </p>
      </div>

      <PageState error={error} loading={loading} />

      {!loading && !error && (
        <>
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
            {cards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
              >
                <div
                  className={`${card.color} text-white w-14 h-14 rounded-full flex items-center justify-center mb-5`}
                >
                  {card.icon}
                </div>
                <h2 className="text-slate-500">{card.title}</h2>
                <h1 className="text-3xl font-bold mt-3">{card.value}</h1>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-5">Authenticated User</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <InfoRow label="Username" value={summary?.authenticatedUser} />
              <InfoRow label="Provider" value={summary?.authenticationProvider} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="bg-slate-100 p-4 rounded-lg">
      <span className="block text-sm text-slate-500">{label}</span>
      <span className="font-semibold text-slate-800">{value || "-"}</span>
    </div>
  );
}

function formatBytes(value = 0) {
  if (!value) {
    return "0 B";
  }

  const units = ["B", "KB", "MB", "GB"];
  let size = value;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }

  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

export default Dashboard;
