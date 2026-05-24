import React, { createContext, useContext, useState, useEffect } from "react";
import { getMe, setAuthToken, clearAuthToken, getToken } from "../api";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (token) {
      getMe()
        .then((userData) => setUser(userData))
        .catch(() => clearAuthToken())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const loginUser = (token, userData) => {
    setAuthToken(token);
    setUser(userData);
  };

  const logoutUser = () => {
    clearAuthToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, loginUser, logoutUser, isAdmin: user?.role === "admin", isAttendant: user?.role === "attendant", isStaff: user?.role === "admin" || user?.role === "attendant" }}
    >
      {children}
    </AuthContext.Provider>
  );
};
