import api from "@/lib/api";

const videoLikeService = {
  getAll: async () => {
    const response = await api.get("/video-likes");
    return response.data;
  },

  getStatus: async (videoId) => {
    const response = await api.get(`/video-likes/${videoId}/status`);
    return response.data;
  },

  like: async (videoId) => {
    const response = await api.post("/video-likes", { videoId });
    return response.data;
  },

  unlike: async (videoId) => {
    const response = await api.delete(`/video-likes/${videoId}`);
    return response.data;
  },
};

export default videoLikeService;
