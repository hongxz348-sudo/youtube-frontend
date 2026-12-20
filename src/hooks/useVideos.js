
import { useEffect, useState } from "react";
import videoService from "@/services/videoService";

const useVideos = () => {
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchVideos = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await videoService.getAllVideos();
      setVideos(data);

    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch videos");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(()=>{
    fetchVideos();
  },[]);

  
  return {
    videos,
    isLoading,
    error,
    refetch: fetchVideos,
  };
};

export default useVideos;
