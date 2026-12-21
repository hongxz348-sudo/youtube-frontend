import { useCallback, useEffect, useState } from "react";
import dashboardVideoService from "@/services/dashboardVideoService";

const RECENT_VIDEO_LIMIT = 6;

export default function useRecentVideos() {
  const [recentVideos, setRecentVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecentVideos = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardVideoService.getMyVideos({
        page: 0,
        size: RECENT_VIDEO_LIMIT,
      });

      setRecentVideos(data.content);
      return data;
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load recent videos");
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecentVideos();
  }, [fetchRecentVideos]);

  return {
    recentVideos,
    isLoading,
    error,
    refetch: fetchRecentVideos,
  };
}
