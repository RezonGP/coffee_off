import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("coffee_token"));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("coffee_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (tokenValue, userData) => {
    setToken(tokenValue);
    setUser(userData);
    localStorage.setItem("coffee_token", tokenValue);
    localStorage.setItem("coffee_user", JSON.stringify(userData));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("coffee_token");
    localStorage.removeItem("coffee_user");
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth phải dùng bên trong AuthProvider");
  return context;
};
