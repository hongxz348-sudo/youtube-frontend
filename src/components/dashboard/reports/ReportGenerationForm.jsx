import { useState } from "react";
import { Download, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import useGenerateReport from "@/hooks/dashboard/useGenerateReport";
import {
  REPORT_FORMATS,
  REPORT_PERIODS,
  REPORT_TYPES,
} from "@/utils/reportUtils";
import DateRangeSelector from "./DateRangeSelector";
import ExportFormatSelector from "./ExportFormatSelector";
import ReportTypeSelector from "./ReportTypeSelector";

export default function ReportGenerationForm() {
  const [reportType, setReportType] = useState(
    REPORT_TYPES.CHANNEL_PERFORMANCE
  );
  const [period, setPeriod] = useState(REPORT_PERIODS.LAST_30_DAYS);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [format, setFormat] = useState(REPORT_FORMATS.CSV);
  const { isGenerating, error, clearError, generateReport } =
    useGenerateReport();

  const updateReportType = (value) => {
    clearError();
    setReportType(value);
  };

  const updatePeriod = (value) => {
    clearError();
    setPeriod(value);
  };

  const updateStartDate = (value) => {
    clearError();
    setStartDate(value);
  };

  const updateEndDate = (value) => {
    clearError();
    setEndDate(value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await generateReport({
      type: reportType,
      format,
      period,
      startDate,
      endDate,
    });
  };

  return (
    <form onSubmit={handleSubmit} aria-busy={isGenerating}>
      <div className="space-y-8">
        <ReportTypeSelector
          value={reportType}
          onChange={updateReportType}
        />

        <div className="border-t border-line" />

        <DateRangeSelector
          period={period}
          startDate={startDate}
          endDate={endDate}
          onPeriodChange={updatePeriod}
          onStartDateChange={updateStartDate}
          onEndDateChange={updateEndDate}
        />

        <div className="border-t border-line" />

        <ExportFormatSelector value={format} onChange={setFormat} />

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500"
          >
            {error}
          </p>
        )}

        <div className="flex justify-end border-t border-line pt-5">
          <Button
            type="submit"
            size="lg"
            disabled={isGenerating}
            className="w-full bg-[#204BFE] text-white hover:bg-[#1B43E5] sm:w-auto"
          >
            {isGenerating ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Download />
            )}
            {isGenerating ? "Generating..." : "Generate Report"}
          </Button>
        </div>
      </div>
    </form>
  );
}
