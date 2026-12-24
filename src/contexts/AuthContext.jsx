import authService from "@/services/auth/authService";

import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "@/components/ui/toast";
import { useNavigate } from "react-router-dom";
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const restoreUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await authService.getMe();
        setUser(currentUser);
        setIsLogged(true);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          setUser(null);
        }
      } finally {
        setIsLoading(false);
      }
    };

    restoreUser();
  }, [isLogged]);

  // Logout
  const logout = async () => {
    try {
      await authService.signOut();
    } catch (error) {
      console.error("Logout API failed:", error);
    }

    localStorage.removeItem("token");
    setUser(null);
    setIsLogged(false);
    setIsLoading(false);

    toast.success("Signed out successfully!");

    navigate("/");
  };

  const value = {
    user,
    isLoading,
    setIsLogged,
    logout,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom Hook
export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthContext must be used inside AuthProvider");
  }

  return context;
}
