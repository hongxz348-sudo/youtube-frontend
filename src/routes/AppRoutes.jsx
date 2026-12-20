import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "@/routes/HomeLayout";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Watch from "@/pages/Watch";
import EditProfile from "@/pages/EditProfile";
import UploadVideo from "@/pages/UploadVideo";
import DashboardLayout from "./DashboardLayout";
import Overview from "@/pages/dashboard/Overview";
import VideosManagement from "@/pages/dashboard/VideosManagement";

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
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="watch/:id" element={<Watch />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/upload" element={<UploadVideo />} />
        </Route>

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="videos" element={<VideosManagement />} />
        </Route>

        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
