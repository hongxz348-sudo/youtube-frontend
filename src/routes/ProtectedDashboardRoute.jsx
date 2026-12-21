
import { useAuthContext } from "@/contexts/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedDashboardRoute = () => {
  const { user, isLoading } = useAuthContext();

  // Wait until authentication check is complete
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  // Redirect if user is not authenticated
  if (!user) {
    return <Navigate to="/Unauthorized" replace />;
  }

  // Allow authenticated users
  return <Outlet />;
};

export default ProtectedDashboardRoute;
