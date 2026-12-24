import { Button } from "@/components/ui/button";
import DateTimePicker from "@/components/ui/date-time-picker";
import { REPORT_PERIODS } from "@/utils/reportUtils";

const periods = [
  { value: REPORT_PERIODS.LAST_7_DAYS, label: "Last 7 Days" },
  { value: REPORT_PERIODS.LAST_30_DAYS, label: "Last 30 Days" },
  { value: REPORT_PERIODS.LAST_90_DAYS, label: "Last 90 Days" },
  { value: REPORT_PERIODS.ALL_TIME, label: "All Time" },
  { value: REPORT_PERIODS.CUSTOM, label: "Custom Range" },
];

export default function DateRangeSelector({
  period,
  startDate,
  endDate,
  onPeriodChange,
  onStartDateChange,
  onEndDateChange,
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">Date range</legend>
      <p className="mt-1 text-xs text-ink-soft">
        Choose the period covered by this report.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {periods.map((option) => (
          <Button
            key={option.value}
            type="button"
            variant={period === option.value ? "chipActive" : "chip"}
            size="sm"
            onClick={() => onPeriodChange(option.value)}
            aria-pressed={period === option.value}
          >
            {option.label}
          </Button>
        ))}
      </div>

      {period === REPORT_PERIODS.CUSTOM && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-ink-soft">Start date</p>
            <div className="mt-2">
              <DateTimePicker
                value={startDate}
                onChange={onStartDateChange}
                label="Start date"
                placeholder="Select start date"
                includeTime={false}
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-ink-soft">End date</p>
            <div className="mt-2">
              <DateTimePicker
                value={endDate}
                onChange={onEndDateChange}
                label="End date"
                placeholder="Select end date"
                includeTime={false}
              />
            </div>
          </div>
        </div>
      )}
    </fieldset>
  );
}
