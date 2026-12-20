import { Badge } from "@/components/ui/badge";

const visibilityStyles = {
  PUBLIC: "bg-emerald-500/10 text-emerald-600",
  UNLISTED: "bg-amber-500/10 text-amber-600",
  PRIVATE: "bg-red-500/10 text-red-600",
};

export default function VisibleBadge({ visibility = "PUBLIC" }) {
  const normalizedVisibility = visibility?.toUpperCase() || "PUBLIC";

  return (
    <Badge
      className={`rounded-full px-2.5 py-1 ${
        visibilityStyles[normalizedVisibility] || visibilityStyles.PUBLIC
      }`}
    >
      {normalizedVisibility}
    </Badge>
  );
}