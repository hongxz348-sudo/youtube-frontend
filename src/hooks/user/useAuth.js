import authService from "@/services/auth/authService";
import { useState } from "react";

const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const signUp = async (user) => {
    try {
      setLoading(true);
      setError("");

      const response = await authService.signUp(user);

      return response;
    } catch (err) {
      const data = err.response?.data;

      const message =
        typeof data === "string" ? data : data?.message || "Signup failed.";

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };


  const signIn = async (user) => {
    try{
      setLoading(true)
      setError("");
      const response = await authService.signIn(user);
      return response;
    }catch(err){
      const data = err.response?.data;
      const message =
        typeof data === "string" ? data : data?.message || "Signup failed.";

      setError(message);
      throw err;
    }finally{
      setLoading(false);
    }
  }
  return { signUp, signIn , loading, error };
};

export default useAuth;
