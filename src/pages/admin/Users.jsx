import { useState } from "react";
import {
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Search,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import useAdminUsers from "@/hooks/admin/useAdminUsers";
import Pagination from "@/pages/dashboard/Pagination";
import userService from "@/services/admin/userService";
import formatDate from "@/utils/formatDate";

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message ||
  error.response?.data ||
  fallback;

const getRole = (user) =>
  typeof user?.role === "string"
    ? user.role.replace(/^ROLE_/, "")
    : user?.role?.name?.replace(/^ROLE_/, "") || "USER";

const resolveAssetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;

  const apiUrl = import.meta.env.VITE_API_URL || "";
  const baseUrl =
    path.startsWith("/api/") && apiUrl.endsWith("/api")
      ? apiUrl.slice(0, -4)
      : apiUrl;

  return `${baseUrl}${path}`;
};

const CreateUserDialog = ({ isCreating, onClose, onSubmit }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      username: username.trim(),
      email: email.trim(),
      password,
      role,
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close create user dialog"
        onClick={onClose}
        disabled={isCreating}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-ink">Create user</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Add a new platform account.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            disabled={isCreating}
            className="rounded-lg p-2 text-ink-soft hover:bg-surface-strong hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="create-user-username"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Username
            </label>
            <Input
              id="create-user-username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Username"
              required
              disabled={isCreating}
              autoFocus
            />
          </div>

          <div>
            <label
              htmlFor="create-user-email"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Email
            </label>
            <Input
              id="create-user-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="alice@example.com"
              required
              disabled={isCreating}
            />
          </div>

          <div>
            <label
              htmlFor="create-user-password"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Password
            </label>
            <div className="relative">
              <Input
                id="create-user-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
                required
                disabled={isCreating}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                aria-pressed={showPassword}
                disabled={isCreating}
                className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-surface-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="create-user-role"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Role
            </label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger
                id="create-user-role"
                disabled={isCreating}
                className="w-full rounded-lg"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="z-[110]">
                <SelectItem value="USER">User</SelectItem>
                <SelectItem value="ADMIN">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isCreating}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                isCreating ||
                !username.trim() ||
                !email.trim() ||
                !password
              }
            >
              {isCreating ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Plus />
              )}
              Create user
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const UserDetailsDialog = ({ user, isLoading, error, onClose }) => {
  if (!user && !isLoading && !error) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close user details"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-lg rounded-2xl border border-line bg-surface p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-ink">User details</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Account information and permissions.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="flex size-9 items-center justify-center rounded-lg text-ink-soft hover:bg-surface-strong hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Loading user...
          </div>
        ) : error ? (
          <p className="mt-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </p>
        ) : (
          <>
            <div className="mt-6 flex items-center gap-4 rounded-xl bg-base p-4">
              <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#204BFE]/10 text-lg font-semibold text-[#204BFE]">
                <span>{user.username?.charAt(0)?.toUpperCase() || "U"}</span>
                {user.profileUrl && (
                  <img
                    src={resolveAssetUrl(user.profileUrl)}
                    alt={`${user.username}'s profile`}
                    className="absolute inset-0 size-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">
                  {user.username}
                </p>
                <p className="mt-1 truncate text-sm text-ink-soft">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                ["Role", getRole(user)],
                ["Created", formatDate(user.createdAt)],
                ["ID", user.id],
                ["Profile URL", user.profileUrl || "No profile image"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-base p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-soft">
                    {label}
                  </p>
                  <p className="mt-2 break-all text-sm text-ink">
                    {value || "—"}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const Users = () => {
  const {
    users,
    search,
    page,
    totalPages,
    totalElements,
    isLoading,
    error,
    setSearch,
    setPage,
    refetch,
    createUser,
    updateRole,
    deleteUser,
  } = useAdminUsers();
  const [details, setDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [userToDelete, setUserToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [updatingRoleId, setUpdatingRoleId] = useState(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async (request) => {
    try {
      setIsCreating(true);
      await createUser(request);
      toast.success("User created successfully.");
      setCreateDialogOpen(false);
      await refetch();
    } catch (createError) {
      toast.error(
        getErrorMessage(createError, "Failed to create user."),
      );
    } finally {
      setIsCreating(false);
    }
  };

  const openDetails = async (id) => {
    setDetails(null);
    setDetailsError("");
    setDetailsLoading(true);

    try {
      const data = await userService.getUser(id);
      setDetails(data);
    } catch (detailsFetchError) {
      setDetailsError(
        getErrorMessage(detailsFetchError, "Failed to load user details."),
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleRoleChange = async (user, role) => {
    if (getRole(user) === role) return;

    try {
      setUpdatingRoleId(user.id);
      await updateRole(user.id, role);
      toast.success(`${user.username}'s role was updated.`);
    } catch (roleError) {
      toast.error(
        getErrorMessage(roleError, "Failed to update user role."),
      );
    } finally {
      setUpdatingRoleId(null);
    }
  };

  const handleDelete = async () => {
    if (!userToDelete) return;

    try {
      setIsDeleting(true);
      await deleteUser(userToDelete.id);
      toast.success("User deleted successfully.");
      setUserToDelete(null);
    } catch (deleteError) {
      toast.error(
        getErrorMessage(deleteError, "Failed to delete user."),
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#204BFE]">Admin</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Users
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Manage platform accounts, roles, and access.
          </p>
        </div>
        <Button onClick={() => setCreateDialogOpen(true)}>
          <Plus />
          Create user
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-semibold text-ink">All users</h2>
            <p className="mt-1 text-xs text-ink-soft">
              {totalElements} {totalElements === 1 ? "user" : "users"} total
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search username or email..."
              className="h-10 w-full rounded-lg border border-line bg-base pl-9 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft focus:border-[#204BFE]"
            />
          </div>
        </div>

        {error && (
          <div className="m-4 flex items-center justify-between gap-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            <span>{error}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => void refetch()}
            >
              Try again
            </Button>
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-sm text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Loading users...
          </div>
        ) : users.length ? (
          <div className="divide-y divide-line">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex flex-col gap-4 p-4 transition-colors hover:bg-base/70 sm:flex-row sm:items-center sm:px-6"
              >
                <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#204BFE]/10 text-sm font-semibold text-[#204BFE]">
                  <span>{user.username?.charAt(0)?.toUpperCase() || "U"}</span>
                  {user.profileUrl && (
                    <img
                      src={resolveAssetUrl(user.profileUrl)}
                      alt=""
                      className="absolute inset-0 size-full object-cover"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">
                    {user.username}
                  </p>
                  <p className="mt-1 truncate text-sm text-ink-soft">
                    {user.email}
                  </p>
                  <p className="mt-2 text-xs text-ink-soft">
                    Joined {formatDate(user.createdAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Select
                    value={getRole(user)}
                    disabled={updatingRoleId === user.id}
                    onValueChange={(role) =>
                      void handleRoleChange(user, role)
                    }
                  >
                    <SelectTrigger
                      aria-label={`Role for ${user.username}`}
                      className="h-8 w-[112px] rounded-lg px-3 py-1 text-xs font-medium"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USER">User</SelectItem>
                      <SelectItem value="ADMIN">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void openDetails(user.id)}
                  >
                    <Eye />
                    Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setUserToDelete(user)}
                    className="text-red-500 hover:bg-red-500/10 hover:text-red-500"
                  >
                    <Trash2 />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-strong text-ink-soft">
              <UserRound className="size-6" />
            </div>
            <h3 className="mt-4 font-medium text-ink">
              {search ? "No matching users" : "No users yet"}
            </h3>
            <p className="mt-1 text-sm text-ink-soft">
              {search
                ? "Try a different username or email."
                : "Users will appear here after they register."}
            </p>
          </div>
        )}

        <Pagination
          currentPage={page + 1}
          totalPages={totalPages}
          onPageChange={(currentPage) => setPage(currentPage - 1)}
        />
      </div>

      <UserDetailsDialog
        user={details}
        isLoading={detailsLoading}
        error={detailsError}
        onClose={() => {
          setDetails(null);
          setDetailsError("");
        }}
      />

      {createDialogOpen && (
        <CreateUserDialog
          isCreating={isCreating}
          onClose={() => setCreateDialogOpen(false)}
          onSubmit={handleCreate}
        />
      )}

      {userToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close delete dialog"
            onClick={() => setUserToDelete(null)}
            disabled={isDeleting}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-5 shadow-2xl sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
                <Trash2 className="size-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-ink">
                  Delete account?
                </h2>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  Delete{" "}
                  <span className="font-medium text-ink">
                    {userToDelete.username}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setUserToDelete(null)}
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button
                onClick={() => void handleDelete()}
                disabled={isDeleting}
                className="bg-red-600 text-white hover:bg-red-700"
              >
                {isDeleting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Trash2 />
                )}
                Delete account
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
