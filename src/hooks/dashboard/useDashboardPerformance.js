import { useCallback, useEffect, useState } from "react";
import dashboardVideoService from "@/services/dashboard/dashboardVideoService";

export default function useDashboardPerformance() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadVideos = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await dashboardVideoService.getMyVideos({
        page: 0,
        size: 50,
      });

      const ownedVideos = Array.isArray(data?.content)
        ? data.content
        : [];

      setVideos(
        [...ownedVideos].sort(
          (left, right) =>
            new Date(left.createdAt).getTime() -
            new Date(right.createdAt).getTime()
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to load video performance."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadVideos();
  }, [loadVideos]);

  return { videos, loading, error, refetch: loadVideos };
}
