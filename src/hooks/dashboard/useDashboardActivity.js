import { useCallback, useEffect, useState } from "react";
import dashboardVideoService from "@/services/dashboard/dashboardVideoService";
import videoService from "@/services/public/videoService";

export default function useDashboardActivity(type) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadActivity = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await dashboardVideoService.getActivity();
      const responseKey =
        type === "liked-videos" ? "likedVideos" : "watchHistory";

      const activityVideos = Array.isArray(data?.[responseKey])
        ? data[responseKey]
        : [];

      const enrichedVideos = await Promise.all(
        activityVideos.map(async (video) => {
          if (video.channelName && video.channelProfileUrl) {
            return video;
          }

          try {
            const details = await videoService.getVideoById(video.videoId);
            return {
              ...video,
              channelName:
                video.channelName ??
                video.uploaderName ??
                details.uploaderName ??
                details.channelName,
              channelProfileUrl:
                video.channelProfileUrl ??
                video.uploaderProfileUrl ??
                details.uploaderProfileUrl ??
                details.channelProfileUrl,
            };
          } catch {
            return video;
          }
        })
      );

      setVideos(enrichedVideos);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to load video activity."
      );
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadActivity();
  }, [loadActivity]);

  return { videos, loading, error, refetch: loadActivity };
}
