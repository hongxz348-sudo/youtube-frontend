import { useAuthContext } from "@/contexts/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

const getRole = (user) => {
  if (typeof user?.role === "string") return user.role;
  if (typeof user?.role?.name === "string") return user.role.name;
  return null;
};

const ProtectedAdminRoute = () => {
  const { user, isLoading } = useAuthContext();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const role = getRole(user);

  if (role !== "ADMIN" && role !== "ROLE_ADMIN") {
    return <Navigate to="/Unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedAdminRoute;
