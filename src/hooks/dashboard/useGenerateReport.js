import { useCallback, useState } from "react";
import { toast } from "@/components/ui/toast";
import reportService from "@/services/dashboard/reportService";
import { validateReportOptions } from "@/utils/reportUtils";

export default function useGenerateReport() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const clearError = useCallback(() => setError(""), []);

  const generateReport = useCallback(async (options) => {
    const validationError = validateReportOptions(options);
    if (validationError) {
      setError(validationError);
      toast.error(validationError);
      return false;
    }

    setIsGenerating(true);
    setError("");

    try {
      await reportService.generateReport(options);
      toast.success("Your report has been generated successfully.");
      return true;
    } catch (generateError) {
      const message =
        generateError instanceof Error
          ? generateError.message
          : "Failed to generate report.";
      setError(message);
      toast.error(message);
      return false;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return {
    isGenerating,
    error,
    clearError,
    generateReport,
  };
}
