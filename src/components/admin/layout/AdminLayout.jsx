import { Outlet, useLocation } from "react-router-dom";

import AdminAside from "@/components/admin/layout/AdminAside";

const AdminLayout = () => {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-base text-ink">
      <AdminAside />
      <main
        key={pathname}
        className="min-w-0 animate-in fade-in-0 slide-in-from-bottom-8 duration-500 ease-out md:ml-64"
      >
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
