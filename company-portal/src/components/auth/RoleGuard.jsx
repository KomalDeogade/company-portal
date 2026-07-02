import useAuth from "../../hooks/useAuth";

function RoleGuard({ allowedRoles = [], children, fallback = null }) {
  const { user } = useAuth();

  const normalizedAllowedRoles = allowedRoles.map((role) => role.toUpperCase());
  const userRoles = (user?.roles || []).map((role) => role.toUpperCase());
  const hasAccess = normalizedAllowedRoles.some((role) => userRoles.includes(role));

  if (!hasAccess) {
    return fallback;
  }

  return children;
}

export default RoleGuard;
