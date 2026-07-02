import { useCallback } from "react";

import PageState from "../../components/common/PageState";
import useApiResource from "../../hooks/useApiResource";
import userService from "../../services/userService";

function Users() {
  const fetchUsers = useCallback(() => userService.getUsers(), []);
  const { data: users = [], error, loading } = useApiResource(fetchUsers, []);

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Users</h1>

      <PageState error={error} loading={loading} />

      {!loading && !error && (
        <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">Username</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Roles</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.subject} className="border-b last:border-b-0">
                  <td className="p-3">{user.username || "-"}</td>
                  <td className="p-3">{user.fullName || "-"}</td>
                  <td className="p-3">{user.email || "-"}</td>
                  <td className="p-3">{user.roles?.join(", ") || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default Users;
