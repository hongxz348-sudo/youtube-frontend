import { useEffect, useState } from "react";
import videoLikeService from "@/services/public/videoLikeService";

function getLikedVideos(data) {
  const items =
    data?.content ??
    data?.items ??
    data?.videoLikes ??
    data?.likedVideos ??
    (Array.isArray(data) ? data : []);

  return items
    .map((item) => {
      const video = item?.video ?? item?.videoResponse ?? item;
      return {
        ...video,
        id: video?.id ?? video?.videoId ?? item?.videoId,
      };
    })
    .filter((video) => video.id);
}

export default function useLikedVideos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadLikedVideos = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await videoLikeService.getAll();

        if (active) {
          setVideos(getLikedVideos(data));
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              err.response?.data ||
              "Failed to load liked videos."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadLikedVideos();

    return () => {
      active = false;
    };
  }, []);

  return { videos, loading, error };
}
