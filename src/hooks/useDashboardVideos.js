import { useCallback, useEffect, useState } from "react";
import dashboardVideoService from "@/services/dashboardVideoService";

export default function useDashboardVideos() {
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // GET: Fetch authenticated user's videos
  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardVideoService.getMyVideos();
      const version = Date.now();

      setVideos(
        data.map((video) => ({
          ...video,
          thumbnailVersion: version,
        })),
      );
      return data;
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to load your videos";

      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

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
    isLoading,
    error,
    refetch,
    updateVideo,
    deleteVideo,
  };
}
