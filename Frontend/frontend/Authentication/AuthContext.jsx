import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const storedUser = localStorage.getItem("userEmail");
    if (storedUser) setUser(storedUser);
    setLoading(false); 
  }, []);

  function login(email) {
    localStorage.setItem("userEmail", email);
    setUser(email);
  }

  function logout() {
    localStorage.removeItem("userEmail");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
