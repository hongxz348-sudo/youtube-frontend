import { Link } from "react-router-dom";
import ScrollReveal from "@/components/shared/ScrollReveal";

const AdminSection = ({ title, description, actionLabel, actionTo }) => (
  <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
    <ScrollReveal>
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium text-[#204BFE]">Admin</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-ink-soft">{description}</p>
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex h-10 items-center justify-center rounded-md bg-[#204BFE] px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          {actionLabel}
        </Link>
      )}
    </div>
    </ScrollReveal>

    <ScrollReveal className="mt-8">
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
      <p className="text-sm text-ink-soft">
        This admin section is ready for its management tools.
      </p>
    </div>
    </ScrollReveal>
  </div>
);

export default AdminSection;
