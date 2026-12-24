import { useCallback, useEffect, useState } from "react";
import dashboardVideoService from "@/services/dashboard/dashboardVideoService";

const PAGE_SIZE = 5;
const DEBOUNCE_DELAY = 500;

export default function useDashboardVideos({
  keyword = "",
  visibility,
  status,
  currentPage = 1,
} = {}) {
  const [videos, setVideos] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);


  const [debouncedKeyword, setDebouncedKeyword] = useState(keyword.trim());

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword.trim());
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [keyword]);


  
  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardVideoService.getMyVideos({
        keyword: debouncedKeyword,
        visibility,
        status,
        page: currentPage - 1,
        size: PAGE_SIZE,
      });

      const version = Date.now();

      setVideos(
        data.content.map((video) => ({
          ...video,
          thumbnailVersion: version,
        })),
      );

      setTotalPages(data.totalPages);
      setTotalElements(data.totalElements);

      return data;
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to load your videos";

      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [debouncedKeyword, visibility, status, currentPage]);


  // PUT: Update video
  const updateVideo = async (id, request, videoFile, thumbnailFile) => {
    setError(null);

    try {
      const updatedVideo = await dashboardVideoService.updateVideo(
        id,
        request,
        videoFile,
        thumbnailFile,
      );

      setVideos((currentVideos) =>
        currentVideos.map((video) => (video.id === id ? updatedVideo : video)),
      );

      return updatedVideo;
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update video");
      throw err;
    }
  };

  
  // DELETE: Delete video
  const deleteVideo = async (id) => {
    setError(null);

    try {
      await dashboardVideoService.deleteVideo(id);

      setVideos((currentVideos) =>
        currentVideos.filter((video) => video.id !== id),
      );

      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete video");
      throw err;
    }
  };

  useEffect(() => {
    refetch();
  }, [refetch]);

  return {
    videos,
    totalPages,
    totalElements,
    isLoading,
    error,
    refetch,
    updateVideo,
    deleteVideo,
  };
}
