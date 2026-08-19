import {
  useEffect,
  useState,
} from "react";

import { authApi } from "../api/authApi";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Restore authentication when application starts
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response =
          await authApi.getCurrentUser();

        const result = response.data;

        if (
          !result?.succeeded ||
          !result?.data
        ) {
          throw new Error(
            "Invalid authentication response.",
          );
        }

        const currentUser = result.data;

        setUser(currentUser);
        setRoles(currentUser.roles || []);

        localStorage.setItem(
          "user",
          JSON.stringify(currentUser),
        );

        localStorage.setItem(
          "roles",
          JSON.stringify(
            currentUser.roles || [],
          ),
        );
      } catch (error) {
        console.error(
          "Authentication initialization failed:",
          error,
        );

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("roles");

        setUser(null);
        setRoles([]);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login
  const login = (loginResponse) => {
    const token = loginResponse?.token;
    const currentUser = loginResponse?.user;
    const userRoles =
      loginResponse?.roles || [];

    if (!token) {
      throw new Error(
        "Authentication token was not received.",
      );
    }

    localStorage.setItem(
      "token",
      token,
    );

    if (currentUser) {
      localStorage.setItem(
        "user",
        JSON.stringify(currentUser),
      );
    }

    localStorage.setItem(
      "roles",
      JSON.stringify(userRoles),
    );

    setUser(currentUser || null);
    setRoles(userRoles);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("roles");

    setUser(null);
    setRoles([]);
  };

  // Check whether user has a role
  const hasRole = (role) => {
    return roles.includes(role);
  };

  // Check whether user has at least one role
  const hasAnyRole = (
    allowedRoles = [],
  ) => {
    return allowedRoles.some((role) =>
      roles.includes(role),
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        roles,
        loading,
        login,
        logout,
        hasRole,
        hasAnyRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}