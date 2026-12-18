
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


  // Update video information
  updateVideoInfo: async (id, video) => {
    const response = await api.put(`/videos/${id}`, video);
    return response.data;
  },

  // Replace video file
  updateVideoFile: async (id, videoFile) => {
    const response = await api.put(`/videos/${id}/file`, videoFile);
    return response.data;
  },

  // Delete video
  deleteVideo: async (id) => {
    const response = await api.delete(`/videos/${id}`);
    return response.data;
  },

  // Get video details
  getVideoById: async (id) => {
    const response = await api.get(`/videos/${id}`);
    return response.data;
  },
};

export default videoService;
