import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import HomeLayout from "@/components/layout/HomeLayout";
import { adminRoutes } from "@/routes/AdminRoutes";
import { authRoutes } from "@/routes/AuthRoutes";
import { dashboardRoutes } from "@/routes/DashboardRoutes";
import { publicRoutes } from "@/routes/PublicRoutes";
import { userRoutes } from "@/routes/UserRoutes";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<HomeLayout />}>
          {publicRoutes}
          {userRoutes}
        </Route>

        {authRoutes}
        {dashboardRoutes}
        {adminRoutes}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
