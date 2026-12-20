
import api from "@/lib/api";

const videoService = {
 
  getAllVideos: async () => {
    const response = await api.get("/videos");
    return response.data;
  },

  // Upload a new video
  uploadVideo: async (formData, onProgress) => {
    const response = await api.post("/videos", formData, {
      onUploadProgress: (event) => {
        if (event.total) {
          const progress = Math.round(
            (event.loaded * 100) / event.total
          );
          onProgress?.(progress);
        }
      },
    });
    return response.data;
  },

  getVideoById: async (videoId) =>{
    const response = await api.get(`/videos/${videoId}`);
    return response.data;
  }
};

export default videoService;
