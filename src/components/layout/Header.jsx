import { useState } from "react";
import {
  CircleUserRound,
  LayoutDashboard,
  LogOut,
  Moon,
  PanelLeft,
  Search,
  Sun,
  Upload,
  UserPen,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useAuthContext } from "@/contexts/AuthContext";
import splitUsername from "@/utils/splitUsername";

export default function Header({
  query,
  onQueryChange,
  dark,
  onToggleTheme,
  onToggleAside,
  asideOpen,
}) {
  const navigate = useNavigate();
  const [mobileSearch, setMobileSearch] = useState(false);
  const { user, logout, isLoading } = useAuthContext();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-base/90 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-[1600px] px-0 sm:px-0">
        <div className="flex h-16 items-center gap-1 sm:gap-4">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-11 w-11 shrink-0 self-center rounded-xl"
            onClick={onToggleAside}
            aria-label={asideOpen ? "Collapse navigation" : "Open navigation"}
            aria-expanded={asideOpen}
          >
            <PanelLeft  className="size-5" />
          </Button>

          <button
            onClick={() => navigate("/")}
            className={cn(
              "w-auto shrink-0 items-center gap-2 rounded-xl transition-opacity hover:opacity-80 sm:flex sm:w-70",
              mobileSearch ? "hidden" : "flex",
            )}
            aria-label="Stream Hub home"
          >
            <span className="whitespace-nowrap text-xl font-bold tracking-tight text-ink sm:text-2xl">
              Stream{" "}
              <span className="bg-linear-to-r from-blue-500 to-violet-500 bg-clip-text font-extrabold text-transparent">
                Hub
              </span>
            </span>
          </button>

          {/* Search */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMobileSearch(false);
              navigate("/");
            }}
            className={cn(
              "relative z-auto h-12 w-full items-center sm:mx-auto sm:flex sm:h-10 sm:max-w-2xl sm:flex-1",
              mobileSearch
                ? "flex animate-in fade-in-0 slide-in-from-right-8 duration-300 ease-out motion-reduce:animate-none"
                : "hidden",
            )}
          >
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search"
              className="h-12 w-full rounded-l-full border border-line bg-surface px-4 text-[15px] text-ink placeholder:text-ink-soft focus:border-primary focus:outline-none sm:h-10"
            />

            <Button
              type="submit"
              variant="secondary"
              aria-label="Search"
              className="h-12 w-12 shrink-0 rounded-l-none rounded-r-full border border-l-0 border-line bg-surface hover:bg-surface-strong sm:h-10 sm:w-16"
            >
              <Search className="h-5 w-5" />
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="ml-1 sm:hidden"
              aria-label="Close search"
              onClick={() => setMobileSearch(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </form>

          {/* Header Actions */}
          <div
            className={cn(
              "ml-auto shrink-0 items-center gap-0.5 sm:ml-0 sm:flex sm:gap-2",
              mobileSearch ? "hidden" : "flex",
            )}
          >
            {/* Mobile Search */}
            <Button
              variant="ghost"
              size="icon"
              className="sm:hidden"
              aria-label="Search"
              onClick={() => setMobileSearch(true)}
            >
              <Search />
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <Sun /> : <Moon />}
            </Button>

            {/* Upload Video */}
            {user && (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Upload video"
                onClick={() => navigate("/upload")}
              >
                <Upload />
              </Button>
            )}

            {isLoading ? (
              <div
                className="ml-1 h-9 w-9 animate-pulse rounded-full bg-surface-strong"
                role="status"
                aria-label="Loading account"
              />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="ml-1 rounded-full outline-none ring-ink-soft focus-visible:ring-2"
                    aria-label="Account menu"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarImage
                        src={
                          user?.profileUrl
                            ? `${import.meta.env.VITE_API_URL}${user.profileUrl}?v=${user.profileVersion || 0}`
                            : undefined
                        }
                        alt={user?.username || "User"}
                      />
                      <AvatarFallback>
                        {splitUsername(user?.username)}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-60">
                  <DropdownMenuLabel className="px-3 py-2">
                    <span className="block truncate font-semibold">
                      {user.username}
                    </span>
                    <span className="block truncate text-sm font-normal text-ink-soft">
                      {user.email}
                    </span>
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onSelect={() =>
                      user && user?.role == "ADMIN"
                        ? navigate("/admin")
                        : navigate("/dashboard")
                    }
                  >
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </DropdownMenuItem>

                  <DropdownMenuItem onSelect={() => navigate("/edit-profile")}>
                    <UserPen className="mr-2 h-4 w-4" />
                    Edit profile
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onSelect={() => {
                      logout();
                      navigate("/");
                    }}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="flex items-center justify-center rounded-full px-2 font-medium sm:px-3"
              >
                <Link to="/login">
                  <CircleUserRound className="h-5 w-4 sm:mr-1" />
                  <span className="hidden sm:inline">Sign in</span>
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
