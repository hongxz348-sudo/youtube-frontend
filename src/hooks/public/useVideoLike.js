import { useCallback, useEffect, useState } from "react";
import videoLikeService from "@/services/public/videoLikeService";

function getLiked(data) {
  if (typeof data === "boolean") return data;
  return Boolean(data?.liked ?? data?.isLiked);
}

export default function useVideoLike(videoId, enabled, initialLikeCount = 0) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(
    Number(initialLikeCount) || 0
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadStatus = useCallback(async () => {
    if (!videoId || !enabled) {
      setLiked(false);
      setLikeCount(Number(initialLikeCount) || 0);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      const data = await videoLikeService.getStatus(videoId);
      setLiked(getLiked(data));
      setLikeCount(
        Number(data?.likeCount ?? initialLikeCount) || 0
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to load like status."
      );
    } finally {
      setLoading(false);
    }
  }, [videoId, enabled, initialLikeCount]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadStatus();
  }, [loadStatus]);

  const toggleLike = async () => {
    if (!videoId) return;

    try {
      setLoading(true);
      setError("");

      if (liked) {
        await videoLikeService.unlike(videoId);
        setLiked(false);
        setLikeCount((current) => Math.max(0, current - 1));
      } else {
        await videoLikeService.like(videoId);
        setLiked(true);
        setLikeCount((current) => current + 1);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to update like."
      );
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { liked, likeCount, loading, error, toggleLike };
}
