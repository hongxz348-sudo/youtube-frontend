import { Route } from "react-router-dom";

import AdminLayout from "@/components/admin/layout/AdminLayout";
import Categories from "@/pages/admin/Categories";
import Overview from "@/pages/admin/Overview";
import Reports from "@/pages/admin/Reports";
import Users from "@/pages/admin/Users";
import Videos from "@/pages/admin/Videos";
import ProtectedAdminRoute from "@/routes/ProtectedAdminRoute";

export const adminRoutes = [
  <Route
    key="protected-admin"
    element={<ProtectedAdminRoute />}
  >
    <Route path="/admin" element={<AdminLayout />}>
      <Route index element={<Overview />} />
      <Route path="categories" element={<Categories />} />
      <Route path="users" element={<Users />} />
      <Route path="videos" element={<Videos />} />
      <Route path="reports" element={<Reports />} />
    </Route>
  </Route>,
];
