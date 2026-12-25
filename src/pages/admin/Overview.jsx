import { FileText, FolderTree, Users, Video } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    label: "Categories",
    description: "Create and manage video categories.",
    to: "/admin/categories",
    icon: FolderTree,
  },
  {
    label: "Users",
    description: "Manage accounts and access.",
    to: "/admin/users",
    icon: Users,
  },
  {
    label: "Videos",
    description: "Review and manage platform videos.",
    to: "/admin/videos",
    icon: Video,
  },
  {
    label: "Reports",
    description: "Review platform reports and activity.",
    to: "/admin/reports",
    icon: FileText,
  },
];

const Overview = () => (
  <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
    <div>
      <p className="text-sm font-medium text-[#204BFE]">Admin</p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Overview
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        Manage the platform from one place.
      </p>
    </div>

    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map(({ label, description, to, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          className="rounded-2xl border border-line bg-surface p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex size-11 items-center justify-center rounded-xl bg-[#204BFE]/10 text-[#204BFE]">
            <Icon className="size-5" />
          </div>
          <h2 className="mt-4 font-semibold text-ink">{label}</h2>
          <p className="mt-1 text-sm text-ink-soft">{description}</p>
        </Link>
      ))}
    </div>
  </div>
);

export default Overview;
