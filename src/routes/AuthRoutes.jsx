import { Route } from "react-router-dom";

import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Unauthorized from "@/pages/errors/Unauthorized";

export const authRoutes = [
  <Route key="login" path="login" element={<Login />} />,
  <Route key="register" path="register" element={<Register />} />,
  <Route
    key="unauthorized"
    path="Unauthorized"
    element={<Unauthorized />}
  />,
];
