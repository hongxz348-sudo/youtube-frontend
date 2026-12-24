import { useAuthContext } from "@/contexts/AuthContext";
import userService from "@/services/auth/userService";
import { useState } from "react";
import { toast } from "@/components/ui/toast";

export default function useUser() {
  const { setUser } = useAuthContext();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateUser = async (formData) => {
    const toastId = toast.loading("Updating profile...");

    try {
      setLoading(true);
      setError(null);

      const updatedUser = await userService.updateUser(formData);

      setUser((currentUser) => ({
        ...currentUser,
        ...updatedUser,
        profileVersion: Date.now(),
      }));

      toast.success("Profile updated successfully!", {
        id: toastId,
      });

      return updatedUser;
    } catch (err) {
      const message = err.response?.data?.message || "Failed to update profile";

      setError(message);

      toast.error(message, {
        id: toastId,
      });

      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    updateUser,
  };
}
