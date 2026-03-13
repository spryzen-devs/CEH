import { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

const login = async (email, password) => {
  const res = await api.post("/auth/login", { email, password });
  localStorage.setItem("token", res.data);

  const userData = await fetchUser();
  return userData;
};

const fetchUser = async () => {
  try {
    const res = await api.get("/test");

    const email = res.data.split("|")[0]
      .replace("Logged in as: ", "")
      .trim();

    const role = res.data.includes("ROLE_ADMIN")
      ? "ADMIN"
      : "STUDENT";

    const userObj = { email, role };
    setUser(userObj);

    return userObj;
  } catch {
    logout();
  }
};

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      fetchUser();
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};