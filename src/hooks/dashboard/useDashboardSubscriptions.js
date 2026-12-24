import { useCallback, useEffect, useRef, useState } from "react";
import dashboardSubscriptionService from "@/services/dashboard/subscriptionService";

const SEARCH_DELAY = 400;

function getSubscriptions(data) {
  return Array.isArray(data?.content) ? data.content : [];
}

function toIsoDate(date) {
  if (!date) return undefined;
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? undefined
    : parsedDate.toISOString();
}

export default function useDashboardSubscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestIdRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, SEARCH_DELAY);

    return () => clearTimeout(timer);
  }, [search]);

  const loadSubscriptions = useCallback(async () => {
    if (fromDate && toDate && fromDate > toDate) {
      setError("The start date must be before the end date.");
      setSubscriptions([]);
      setTotalPages(0);
      setTotalElements(0);
      setLoading(false);
      return;
    }

    const requestId = ++requestIdRef.current;
    setLoading(true);
    setError("");

    try {
      const data = await dashboardSubscriptionService.getAll({
        keyword: debouncedSearch,
        fromDate: toIsoDate(fromDate),
        toDate: toIsoDate(toDate),
        page,
        size: pageSize,
      });

      if (requestId !== requestIdRef.current) return;

      setSubscriptions(getSubscriptions(data));
      setTotalPages(Number(data?.totalPages) || 0);
      setTotalElements(Number(data?.totalElements) || 0);
    } catch (err) {
      if (requestId !== requestIdRef.current) return;
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to load subscriptions."
      );
      setSubscriptions([]);
    } finally {
      if (requestId === requestIdRef.current) setLoading(false);
    }
  }, [debouncedSearch, fromDate, page, pageSize, toDate]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSubscriptions();
  }, [loadSubscriptions]);

  const updateSearch = (value) => {
    setSearch(value);
    setPage(0);
  };

  const updateFromDate = (value) => {
    setFromDate(value);
    setPage(0);
  };

  const updateToDate = (value) => {
    setToDate(value);
    setPage(0);
  };

  const updatePageSize = (value) => {
    setPageSize(Number(value));
    setPage(0);
  };

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setFromDate("");
    setToDate("");
    setPage(0);
  };

  return {
    subscriptions,
    search,
    fromDate,
    toDate,
    page,
    pageSize,
    totalPages,
    totalElements,
    loading,
    error,
    setSearch: updateSearch,
    setFromDate: updateFromDate,
    setToDate: updateToDate,
    setPageSize: updatePageSize,
    setPage,
    clearFilters,
  };
}
