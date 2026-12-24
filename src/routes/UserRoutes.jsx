import { Route } from "react-router-dom";

import EditProfile from "@/pages/user/EditProfile";
import LikedVideos from "@/pages/user/LikedVideos";
import UploadVideo from "@/pages/user/UploadVideo";
import WatchHistory from "@/pages/user/WatchHistory";
import ProtectedDashboardRoute from "@/routes/ProtectedDashboardRoute";

export const userRoutes = [
  <Route
    key="protected-user"
    element={<ProtectedDashboardRoute />}
  >
    <Route path="edit-profile" element={<EditProfile />} />
    <Route path="upload" element={<UploadVideo />} />
    <Route path="liked-videos" element={<LikedVideos />} />
    <Route path="watch-history" element={<WatchHistory />} />
  </Route>,
];
