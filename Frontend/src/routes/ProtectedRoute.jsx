import { Navigate, useLocation } from "react-router-dom";

import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({
  children,
  allowedRoles = [],
}) {
  const {
    user,
    roles,
    loading,
  } = useAuth();

  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-500">
          Loading...
        </p>
      </div>
    );
  }

  // User is not authenticated
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Route doesn't require a specific role
  if (allowedRoles.length === 0) {
    return children;
  }

  // User doesn't have required role
  const hasPermission = allowedRoles.some((role) =>
    roles.includes(role),
  );

  if (!hasPermission) {
    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  return children;
}