import { Heart, History, Home } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuthContext } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", to: "/", icon: Home, end: true },
  { label: "Liked videos", to: "/liked-videos", icon: Heart },
  { label: "Watch history", to: "/watch-history", icon: History },
];

export default function HomeAside({ open, onClose }) {
  const { user } = useAuthContext();

  const closeOnMobile = () => {
    if (window.innerWidth < 768) onClose();
  };

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-x-0 bottom-0 top-16 z-30 bg-black/30 md:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed bottom-0 left-0 top-16 z-40 w-70 shrink-0 border-r border-line bg-base transition-transform duration-200 md:bottom-auto md:h-[calc(100dvh-4rem)] md:translate-x-0 md:transition-[width]",
          open
            ? "translate-x-0 md:w-15 lg:w-60"
            : "-translate-x-full md:w-15 lg:w-15"
        )}
      >
        <nav className="flex h-full flex-col gap-1 p-3">
          {navigation.map(({ label, to, icon: Icon, end }) => {
            if (
              (to === "/liked-videos" || to === "/watch-history") &&
              !user
            ) {
              return null;
            }

            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={closeOnMobile}
                className={({ isActive }) =>
                  cn(
                    "flex h-11 items-center justify-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
                    open
                      ? "justify-start px-3 md:px-0 lg:px-3"
                      : "justify-center px-0 lg:justify-center",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-ink-soft hover:rounded-lg hover:bg-surface-strong hover:text-ink"
                  )
                }
              >
                <Icon className="size-5 shrink-0" />
                {open && (
                  <span className="inline md:hidden lg:inline">
                    {label}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
