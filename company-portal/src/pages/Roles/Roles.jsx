import { useCallback } from "react";

import PageState from "../../components/common/PageState";
import useApiResource from "../../hooks/useApiResource";
import roleService from "../../services/roleService";

function Roles() {
  const fetchRoles = useCallback(() => roleService.getRoles(), []);
  const { data: roles = [], error, loading } = useApiResource(fetchRoles, []);

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Roles</h1>

      <PageState error={error} loading={loading} />

      {!loading && !error && (
        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role) => (
            <div key={role.name} className="bg-white shadow rounded-xl p-6">
              <h2 className="text-xl font-bold">{role.name}</h2>
              <p className="text-slate-500 mt-2">{role.source}</p>
            </div>
          ))}

          {roles.length === 0 && (
            <div className="bg-white shadow rounded-xl p-6 text-slate-500">
              No roles returned by the backend.
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default Roles;
