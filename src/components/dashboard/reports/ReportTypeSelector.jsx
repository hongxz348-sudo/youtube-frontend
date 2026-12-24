import { BarChart3, Video } from "lucide-react";

const reportTypes = [
  {
    value: "CHANNEL_PERFORMANCE",
    label: "Channel Performance",
    description:
      "Total videos, views, likes, comments, and subscribers.",
    icon: BarChart3,
  },
  {
    value: "VIDEO",
    label: "Video Report",
    description:
      "Video title, upload date, visibility, status, views, likes, and comments.",
    icon: Video,
  },
];

export default function ReportTypeSelector({ value, onChange }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">Report type</legend>
      <p className="mt-1 text-xs text-ink-soft">
        Choose the information you want in your report.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {reportTypes.map((type) => {
          const Icon = type.icon;
          const selected = value === type.value;

          return (
            <button
              key={type.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(type.value)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                selected
                  ? "border-[#204BFE] bg-[#204BFE]/5 ring-1 ring-[#204BFE]"
                  : "border-line bg-base hover:bg-surface-strong"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                    selected
                      ? "bg-[#204BFE] text-white"
                      : "bg-surface-strong text-ink-soft"
                  }`}
                >
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="font-medium text-ink">{type.label}</p>
                  <p className="mt-1 text-xs leading-5 text-ink-soft">
                    {type.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
