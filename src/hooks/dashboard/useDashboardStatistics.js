import { useCallback, useEffect, useState } from "react";
import dashboardVideoService from "@/services/dashboard/dashboardVideoService";

export default function useDashboardStatistics() {
  const [statistics, setStatistics] = useState({
    totalVideos: 0,
    publicVideos: 0,
    privateVideos: 0,
    unlistedVideos: 0,
    totalViews: 0,
    totalLikes: 0,
    totalComments: 0,
    subscriberCount: 0,
    videoPerformance: [],
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStatistics = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardVideoService.getStatistics();
      setStatistics(data);
      return data;
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load dashboard statistics"
      );
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatistics();
  }, [fetchStatistics]);

  return {
    statistics,
    isLoading,
    error,
    refetch: fetchStatistics,
  };
}