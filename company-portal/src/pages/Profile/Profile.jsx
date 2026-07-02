import { useCallback } from "react";

import PageState from "../../components/common/PageState";
import useApiResource from "../../hooks/useApiResource";
import profileService from "../../services/profileService";

function Profile() {
  const fetchProfile = useCallback(() => profileService.getProfile(), []);
  const { data: profile, error, loading } = useApiResource(fetchProfile);

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <PageState error={error} loading={loading} />

      {!loading && !error && (
        <div className="bg-white rounded-xl shadow p-6 space-y-3">
          <ProfileRow label="Username" value={profile?.username} />
          <ProfileRow label="Name" value={profile?.fullName} />
          <ProfileRow label="Email" value={profile?.email} />
          <ProfileRow label="Roles" value={profile?.roles?.join(", ")} />
          <ProfileRow label="Subject" value={profile?.subject} />
        </div>
      )}
    </>
  );
}

function ProfileRow({ label, value }) {
  return (
    <p>
      <strong>{label}:</strong> {value || "-"}
    </p>
  );
}

export default Profile;
