import { useState } from "react";
import {
  CircleUserRound,
  LayoutDashboard,
  LogOut,
  Moon,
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

function initialsOf(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "SH";

  return parts
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export default function Header({ query, onQueryChange, dark, onToggleTheme }) {
  const navigate = useNavigate();
  const [mobileSearch, setMobileSearch] = useState(false);
  const { user, logout, isLoading } = useAuthContext();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-base/90 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-[1600px] px-3 sm:px-6">
        <div className="flex h-16 items-center gap-2 sm:gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex w-70 shrink-0 items-center gap-2 rounded-xl transition-opacity hover:opacity-80"
            aria-label="Stream Hub home"
          >
            <span className="whitespace-nowrap text-2xl font-bold tracking-tight text-ink">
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
              "absolute inset-x-3 top-2 z-10 h-12 items-center sm:relative sm:inset-auto sm:z-auto sm:mx-auto sm:flex sm:h-10 sm:max-w-2xl sm:flex-1",
              mobileSearch ? "flex" : "hidden",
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
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:ml-0 sm:gap-2">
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
                        key={`${user?.profileUrl}-${user?.profileVersion || 0}`}
                        src={
                          user?.profilePreviewUrl ||
                          (user?.profileUrl
                            ? `${import.meta.env.VITE_API_URL}${user.profileUrl}?v=${user.profileVersion || 0}`
                            : undefined)
                        }
                        alt={user?.username || "User"}
                      />
                      <AvatarFallback>
                        {initialsOf(user?.username)}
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

                  <DropdownMenuItem onSelect={() => navigate("/")}>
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
                className="flex items-center justify-center rounded-full font-medium"
              >
                <Link to="/login">
                  <CircleUserRound className="mr-1 h-5 w-4" />
                  Sign in
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
