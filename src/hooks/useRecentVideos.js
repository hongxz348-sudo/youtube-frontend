import { useCallback, useEffect, useState } from "react";
import videoService from "@/services/videoService";

const RECENT_VIDEO_LIMIT = 6;

export default function useRecentVideos() {
  const [recentVideos, setRecentVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecentVideos = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await videoService.getAllVideos(
        "",
        0,
        RECENT_VIDEO_LIMIT
      );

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
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRecentVideos();
  }, [fetchRecentVideos]);

  return {
    recentVideos,
    isLoading,
    error,
    refetch: fetchRecentVideos,
  };
}
