import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);      

  /* Auto‑login on refresh */
  useEffect(() => {
    axios.get("http://localhost:5000/api/auth/me", { withCredentials: true })
      .then(res => {
        setUser(res.data); // Make sure to access res.data
      })
      .finally(() => setLoading(false));
  }, []);

  const value = { 
    user, 
    setUser,
    isAdmin: user?.isAdmin || false // Add this helper property
  };
  
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};