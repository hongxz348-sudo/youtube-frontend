import { FileSpreadsheet, FileText, Sheet } from "lucide-react";

const formats = [
  {
    value: "CSV",
    label: "CSV",
    description: "Compatible with spreadsheet apps.",
    icon: FileSpreadsheet,
    enabled: true,
  },
  {
    value: "EXCEL",
    label: "Excel",
    description: "Coming Soon",
    icon: Sheet,
    enabled: false,
  },
  {
    value: "PDF",
    label: "PDF",
    description: "Coming Soon",
    icon: FileText,
    enabled: false,
  },
];

export default function ExportFormatSelector({ value, onChange }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">Export format</legend>
      <p className="mt-1 text-xs text-ink-soft">
        CSV export is currently available.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {formats.map((format) => {
          const Icon = format.icon;
          const selected = value === format.value;

          return (
            <button
              key={format.value}
              type="button"
              disabled={!format.enabled}
              aria-pressed={selected}
              onClick={() => format.enabled && onChange(format.value)}
              className={`rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${
                selected
                  ? "border-[#204BFE] bg-[#204BFE]/5 ring-1 ring-[#204BFE]"
                  : "border-line bg-base"
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon className="size-4 text-ink-soft" />
                <p className="text-sm font-medium text-ink">{format.label}</p>
              </div>
              <p className="mt-1 text-xs text-ink-soft">
                {format.description}
              </p>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
