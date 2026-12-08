import { createContext, useContext, useState } from "react";
import { storage } from "../data/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.getSession());

  function login(userData) {
    setUser(userData);
    storage.setSession(userData);
  }

  function logout() {
    setUser(null);
    storage.clearSession();
  }

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
