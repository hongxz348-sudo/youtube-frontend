import { useCallback, useEffect, useState } from "react";

import overviewService from "@/services/admin/overviewService";

const EMPTY_OVERVIEW = {
  totalUsers: 0,
  totalVideos: 0,
  totalViews: 0,
  comments: 0,
  totalLikes: 0,
  platformActivity: [],
  recentUsers: [],
  recentVideos: [],
};

const getErrorMessage = (error) =>
  error.response?.data?.message || "Failed to load admin overview";

export default function useAdminOverview() {
  const [overview, setOverview] = useState(EMPTY_OVERVIEW);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await overviewService.getOverview();
      setOverview(data);
      return data;
    } catch (fetchError) {
      setError(getErrorMessage(fetchError));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const loadOverview = async () => {
      try {
        const data = await overviewService.getOverview();
        if (active) {
          setOverview(data);
          setError(null);
        }
      } catch (fetchError) {
        if (active) {
          setError(getErrorMessage(fetchError));
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void loadOverview();

    return () => {
      active = false;
    };
  }, []);

  return {
    overview,
    isLoading,
    error,
    refetch,
  };
}
