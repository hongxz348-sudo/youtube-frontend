import { useCallback, useEffect, useRef, useState } from "react";

import videoService from "@/services/admin/videoService";

const SEARCH_DELAY = 400;

const getVideos = (data) =>
  Array.isArray(data?.content)
    ? data.content
    : Array.isArray(data)
      ? data
      : [];

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.response?.data ||
  "Failed to load videos";

export default function useAdminVideos(filters) {
  const [videos, setVideos] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestIdRef = useRef(0);

  const loadVideos = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    setError(null);

    try {
      const data = await videoService.getVideos({
        ...filters,
        page: Math.max(0, (filters.currentPage || 1) - 1),
      });

      if (requestId !== requestIdRef.current) return;

      setVideos(getVideos(data));
      setTotalPages(Number(data?.totalPages) || 0);
      setTotalElements(Number(data?.totalElements) || 0);
    } catch (fetchError) {
      if (requestId !== requestIdRef.current) return;
      setError(getErrorMessage(fetchError));
      setVideos([]);
      setTotalPages(0);
      setTotalElements(0);
    } finally {
      if (requestId === requestIdRef.current) setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadVideos();
    }, SEARCH_DELAY);

    return () => clearTimeout(timer);
  }, [loadVideos]);

  const updateVisibility = async (id, visibility) => {
    const updated = await videoService.updateVisibility(id, visibility);
    setVideos((current) =>
      current.map((video) =>
        String(video.id) === String(id)
          ? { ...video, ...(updated || {}), visibility }
          : video,
      ),
    );
  };

  const deleteVideo = async (id) => {
    await videoService.deleteVideo(id);
    setVideos((current) =>
      current.filter((video) => String(video.id) !== String(id)),
    );
    setTotalElements((current) => Math.max(0, current - 1));
  };

  return {
    videos,
    totalPages,
    totalElements,
    isLoading,
    error,
    refetch: loadVideos,
    updateVisibility,
    deleteVideo,
  };
}
