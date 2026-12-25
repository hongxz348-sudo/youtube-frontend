import {
  FileText,
  FolderTree,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Users,
  Video,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { useAuthContext } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const navigation = [
  {
    label: "Overview",
    to: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Categories",
    to: "/admin/categories",
    icon: FolderTree,
  },
  {
    label: "Users",
    to: "/admin/users",
    icon: Users,
  },
  {
    label: "Videos",
    to: "/admin/videos",
    icon: Video,
  },
  {
    label: "Reports",
    to: "/admin/reports",
    icon: FileText,
  },
];

const AdminAside = () => {
  const { user, logout } = useAuthContext();

  return (
    <aside className="border-b border-line bg-surface md:fixed md:inset-y-0 md:left-0 md:z-40 md:h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="flex h-full flex-col px-3 py-3 md:px-4 md:py-5">
        <Link
          to="/admin"
          className="mb-3 flex items-center gap-2 border-b border-line px-2 pb-4 pt-2 md:mb-8"
        >
          <ShieldCheck className="size-6 text-[#204BFE]" />
          <span className="text-xl font-bold tracking-tight text-ink">
            Admin <span className="text-2xl text-[#204BFE]">Panel</span>
          </span>
        </Link>

        <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
          {navigation.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "relative flex min-w-fit items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors before:absolute before:left-0 before:top-1/2 before:h-6 before:w-[5px] before:-translate-y-1/2 before:rounded-full before:transition-colors",
                  isActive
                    ? "text-[#204BFE] before:bg-[#204BFE]"
                    : "text-ink-soft hover:rounded-lg hover:bg-surface-strong hover:text-ink",
                )
              }
            >
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:mt-auto md:block">
          {user && (
            <div className="mt-4 flex items-center gap-3 border-t border-line px-2 pt-4">
              <Avatar className="size-9 ring-1 ring-line">
                <AvatarImage
                  src={
                    user.profileUrl
                      ? `${import.meta.env.VITE_API_URL}${user.profileUrl}?v=${user.profileVersion || 0}`
                      : undefined
                  }
                  alt={user.username || "Admin"}
                />
                <AvatarFallback>
                  {user.username?.charAt(0).toUpperCase() || "A"}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">
                  {user.username}
                </p>
                <p className="truncate text-xs text-ink-soft">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg p-2 text-ink-soft transition-colors hover:bg-surface-strong hover:text-ink"
                aria-label="Sign out"
              >
                <LogOut className="size-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default AdminAside;
