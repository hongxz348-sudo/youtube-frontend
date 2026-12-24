import { Route } from "react-router-dom";

import DashboardLayout from "@/components/layout/DashboardLayout";
import CommentsManagement from "@/pages/dashboard/CommentsManagement";
import Overview from "@/pages/dashboard/Overview";
import ReportsPage from "@/pages/dashboard/ReportsPage";
import SubscriptionsManagement from "@/pages/dashboard/SubscriptionsManagement";
import VideoLikesManagement from "@/pages/dashboard/VideoLikesManagement";
import VideosManagement from "@/pages/dashboard/VideosManagement";
import ProtectedDashboardRoute from "@/routes/ProtectedDashboardRoute";

export const dashboardRoutes = [
  <Route
    key="protected-dashboard"
    element={<ProtectedDashboardRoute />}
  >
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
  </Route>,
];
