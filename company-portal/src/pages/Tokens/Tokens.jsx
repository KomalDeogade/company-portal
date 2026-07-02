import { useCallback } from "react";

import PageState from "../../components/common/PageState";
import useApiResource from "../../hooks/useApiResource";
import tokenService from "../../services/tokenService";

function Tokens() {
  const fetchTokenInfo = useCallback(() => tokenService.getTokenInfo(), []);
  const { data: tokenInfo, error, loading } = useApiResource(fetchTokenInfo);
  const accessToken = tokenService.getAccessToken();

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">JWT Token</h1>

      <PageState error={error} loading={loading} />

      {!loading && !error && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow p-6 grid md:grid-cols-2 gap-4">
            <Info label="Subject" value={tokenInfo?.subject} />
            <Info label="Issuer" value={tokenInfo?.issuer} />
            <Info label="Audience" value={tokenInfo?.audience} />
            <Info label="Roles" value={tokenInfo?.roles?.join(", ")} />
            <Info label="Issued At" value={formatDate(tokenInfo?.issuedAt)} />
            <Info label="Expires At" value={formatDate(tokenInfo?.expiresAt)} />
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p className="font-semibold">Access Token</p>
            <textarea
              className="w-full mt-4 border rounded-lg p-3 h-56"
              value={accessToken || "No token available in the frontend token store."}
              readOnly
            />
          </div>
        </div>
      )}
    </>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <span className="block text-sm text-slate-500">{label}</span>
      <span className="font-semibold break-all">{value || "-"}</span>
    </div>
  );
}

function formatDate(value) {
  return value ? new Date(value).toLocaleString() : "-";
}

export default Tokens;
