import api from "@/lib/api";
import {
  downloadBlob,
  getReportFilename,
  getReportParams,
  getReportErrorMessage,
} from "@/utils/reportUtils";

const reportService = {
  generateReport: async (options) => {
    try {
      const response = await api.get("/dashboard/reports", {
        params: getReportParams(options),
        responseType: "blob",
      });

      if (!response.data || response.data.size === 0) {
        throw new Error("No data available for the selected period.");
      }

      const disposition =
        response.headers?.["content-disposition"] ??
        response.headers?.get?.("content-disposition");
      const filename = getReportFilename(disposition, options.type);

      downloadBlob(response.data, filename);
      return filename;
    } catch (error) {
      throw new Error(await getReportErrorMessage(error), {
        cause: error,
      });
    }
  },
};

export default reportService;
