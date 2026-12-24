import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "@/routes/HomeLayout";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Watch from "@/pages/Watch";
import LikedVideos from "@/pages/LikedVideos";
import WatchHistory from "@/pages/WatchHistory";
import EditProfile from "@/pages/EditProfile";
import UploadVideo from "@/pages/UploadVideo";
import DashboardLayout from "./DashboardLayout";
import Overview from "@/pages/dashboard/Overview";
import VideosManagement from "@/pages/dashboard/VideosManagement";
import CommentsManagement from "@/pages/dashboard/CommentsManagement";
import SubscriptionsManagement from "@/pages/dashboard/SubscriptionsManagement";
import VideoLikesManagement from "@/pages/dashboard/VideoLikesManagement";
import ReportsPage from "@/pages/dashboard/ReportsPage";
import Unauthorized from "@/pages/errors/Unauthorized";
import ProtectedDashboardRoute from "./ProtectedDashboardRoute";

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

          <Route element={<ProtectedDashboardRoute />}>
            <Route path="edit-profile" element={<EditProfile />} />
            <Route path="upload" element={<UploadVideo />} />
            <Route path="liked-videos" element={<LikedVideos />} />
            <Route path="watch-history" element={<WatchHistory />} />
          </Route>
        </Route>

        <Route element={<ProtectedDashboardRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="videos" element={<VideosManagement />} />
            <Route path="comments" element={<CommentsManagement />} />
            <Route
              path="subscriptions"
              element={<SubscriptionsManagement />}
            />
            <Route path="video-likes" element={<VideoLikesManagement />} />
            <Route path="reports" element={<ReportsPage />} />
          </Route>
        </Route>

        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        <Route path="Unauthorized" element={<Unauthorized />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
