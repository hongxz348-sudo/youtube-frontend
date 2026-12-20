import DashboardAside from "@/components/layout/DashboardAside"
import { Outlet, useLocation } from "react-router-dom"

const DashboardLayout = () => {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-base text-ink">
      <DashboardAside />
      <main
        key={pathname}
        className="min-w-0 animate-in fade-in-0 slide-in-from-bottom-8 duration-500 ease-out md:ml-64"
      >
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout