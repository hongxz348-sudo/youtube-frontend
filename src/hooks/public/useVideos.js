
import { useCallback, useEffect, useRef, useState } from "react";
import videoService from "@/services/public/videoService";

const PAGE_SIZE = 10;
const DEBOUNCE_DELAY = 500;

const useVideos = (keyword = "", categoryId) => {
  
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(0);

  const [debouncedKeyword, setDebouncedKeyword] = useState(keyword.trim());
  const [refreshKey, setRefreshKey] = useState(0);

  const requestIdRef = useRef(0);
  const loadingRef = useRef(false);

  // 1. Debounce search keyword
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword.trim());
  }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [keyword]);

  // 2. Fetch first page when keyword changes
  useEffect(() => {
    const requestId = ++requestIdRef.current;

    const fetchFirstPage = async () => {
      await Promise.resolve();

      loadingRef.current = true;
      setVideos([]);
      setPage(0);
      setHasMore(true);
      setError(null);
      setIsLoading(true);
      setIsLoadingMore(false);

      try {
        const data = await videoService.getAllVideos(
          debouncedKeyword,
          0,
          PAGE_SIZE,
          categoryId
        );

        if (requestId !== requestIdRef.current) return;

        setVideos(data.content);
        setPage(data.number);
        setHasMore(!data.last);
      } catch (err) {
        if (requestId === requestIdRef.current) {
          setError(
            err.response?.data?.message || "Failed to fetch videos"
          );
        }
      } finally {
        if (requestId === requestIdRef.current) {
          loadingRef.current = false;
          setIsLoading(false);
        }
      }
    };

    fetchFirstPage();

    return () => {
      requestIdRef.current = requestId + 1;
      loadingRef.current = false;
    };
  }, [debouncedKeyword, categoryId, refreshKey]);

  // 3. Load next page
  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMore || isLoading) return;

    const requestId = requestIdRef.current;
    const nextPage = page + 1;

    loadingRef.current = true;
    setIsLoadingMore(true);
    setError(null);

    try {
      const data = await videoService.getAllVideos(
        debouncedKeyword,
        nextPage,
        PAGE_SIZE,
        categoryId
      );

      if (requestId !== requestIdRef.current) return;

      setVideos((prev) => {
        // Prevent duplicate videos
        const existingIds = new Set(prev.map((video) => video.id));
        const newVideos = data.content.filter(
          (video) => !existingIds.has(video.id)
        );

        return [...prev, ...newVideos];
      });

      setPage(data.number);
      setHasMore(!data.last);
    } catch (err) {
      if (requestId === requestIdRef.current) {
        setError(
          err.response?.data?.message || "Failed to load more videos"
        );
      }
    } finally {
      if (requestId === requestIdRef.current) {
        loadingRef.current = false;
        setIsLoadingMore(false);
      }
    }
  }, [page, hasMore, isLoading, debouncedKeyword, categoryId]);

  // 4. Refresh videos
  const refetch = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  return {
    videos,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    loadMore,
    refetch,
  };
};

export default useVideos;
