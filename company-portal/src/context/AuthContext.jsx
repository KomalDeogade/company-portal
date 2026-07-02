import { useEffect, useState } from "react";

import { AuthContext } from "./authContextObject";
import authService from "../services/authService";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    authService.init().then(() => {
      if (!mounted) {
        return;
      }

      setUser(authService.getUser());
      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const login = (userData) => {
    if (userData) {
      setUser(userData);
      return;
    }

    authService.login();
  };

  const logout = () => {
    setUser(null);
    authService.logout();
  };

  return (

    <AuthContext.Provider
      value={{
        user,
        loading,
        authenticated: Boolean(user),
        login,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>
  );
}
