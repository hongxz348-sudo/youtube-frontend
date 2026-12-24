export const REPORT_TYPES = {
  CHANNEL_PERFORMANCE: "CHANNEL_PERFORMANCE",
  VIDEO: "VIDEO",
};

export const REPORT_PERIODS = {
  LAST_7_DAYS: "7_DAYS",
  LAST_30_DAYS: "30_DAYS",
  LAST_90_DAYS: "90_DAYS",
  ALL_TIME: "ALL_TIME",
  CUSTOM: "CUSTOM",
};

export const REPORT_FORMATS = {
  CSV: "CSV",
};

const VALID_PERIODS = new Set([
  REPORT_PERIODS.LAST_7_DAYS,
  REPORT_PERIODS.LAST_30_DAYS,
  REPORT_PERIODS.LAST_90_DAYS,
  REPORT_PERIODS.ALL_TIME,
  REPORT_PERIODS.CUSTOM,
]);

function parseDate(date) {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function validateReportOptions({
  type,
  format,
  period,
  startDate,
  endDate,
}) {
  if (!Object.values(REPORT_TYPES).includes(type)) {
    return "Select a valid report type.";
  }

  if (format !== REPORT_FORMATS.CSV) {
    return "Only CSV reports are currently supported.";
  }

  if (!VALID_PERIODS.has(period)) {
    return "Select a valid date range.";
  }

  if (period === REPORT_PERIODS.CUSTOM) {
    if (!startDate || !endDate) {
      return "Select both a start date and end date.";
    }

    const parsedStart = parseDate(startDate);
    const parsedEnd = parseDate(endDate);

    if (!parsedStart || !parsedEnd) {
      return "Enter a valid date range.";
    }

    if (parsedStart > parsedEnd) {
      return "Start date must be before or equal to end date.";
    }
  }

  return "";
}

export function getReportParams({
  type,
  format,
  period,
  startDate,
  endDate,
}) {
  const params = { type, format };

  if (period === REPORT_PERIODS.CUSTOM) {
    params.startDate = `${startDate}T00:00:00Z`;
    params.endDate = `${endDate}T23:59:59Z`;
  } else {
    params.period = period;
  }

  return params;
}

function sanitizeFilename(filename) {
  const printableFilename = [...filename]
    .filter((character) => character.charCodeAt(0) >= 32)
    .join("");

  return printableFilename
    .replace(/[<>:"/\\|?*]/g, "_")
    .replace(/\s+/g, " ")
    .trim();
}

export function getReportFilename(disposition, type) {
  const fallback = `streamhub-${type.toLowerCase()}-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;

  if (!disposition) return fallback;

  const encodedMatch = disposition.match(
    /filename\*=UTF-8''([^;]+)/i
  );
  const plainMatch = disposition.match(/filename="?([^";]+)"?/i);

  let filename = encodedMatch?.[1] || plainMatch?.[1];
  if (!filename) return fallback;

  try {
    filename = decodeURIComponent(filename);
  } catch {
    // Keep the original filename if it cannot be decoded.
  }

  return sanitizeFilename(filename) || fallback;
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 0);
}

async function parseBlobError(blob) {
  if (!(blob instanceof Blob)) return "";

  try {
    const text = await blob.text();
    const parsed = JSON.parse(text);
    return typeof parsed?.message === "string" ? parsed.message : "";
  } catch {
    return "";
  }
}

export async function getReportErrorMessage(error) {
  const status = error?.response?.status;

  if (status === 401) {
    return "Session expired. Please sign in again.";
  }

  if (status === 403) {
    return "You do not have permission to generate this report.";
  }

  if (status === 404) {
    return "No data available for the selected period.";
  }

  if (status === 400) {
    return "Invalid date range. Please check your selection.";
  }

  const blobMessage = await parseBlobError(error?.response?.data);
  if (/no data/i.test(blobMessage)) {
    return "No data available for the selected period.";
  }

  if (/invalid date|date range/i.test(blobMessage)) {
    return "Invalid date range. Please check your selection.";
  }

  if (/session|unauthorized/i.test(blobMessage)) {
    return "Session expired. Please sign in again.";
  }

  if (error?.message === "No data available for the selected period.") {
    return error.message;
  }

  if (error?.code === "ERR_NETWORK") {
    return "Unable to connect to the server. Please try again.";
  }

  return "Failed to generate report.";
}
