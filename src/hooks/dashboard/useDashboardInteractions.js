import { useCallback, useEffect, useState } from "react";
import dashboardVideoService from "@/services/dashboard/dashboardVideoService";

export default function useDashboardInteractions(type) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadInteractions = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await dashboardVideoService.getInteractions();
      const responseKey =
        type === "video-likes"
          ? "likes"
          : type === "subscriptions"
            ? "subscriptions"
            : "comments";

      setItems(Array.isArray(data?.[responseKey])
        ? data[responseKey]
        : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to load channel interactions."
      );
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadInteractions();
  }, [loadInteractions]);

  return { items, loading, error, refetch: loadInteractions };
}
