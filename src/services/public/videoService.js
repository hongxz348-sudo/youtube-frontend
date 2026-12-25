import api from "@/lib/api";

const videoService = {
  // Get videos with backend search and pagination
  getAllVideos: async (
    keyword = "",
    page = 0,
    size = 10,
    categoryId
  ) => {
    const response = await api.get("/videos", {
      params: {
        keyword: keyword.trim() || undefined,
        categoryId: categoryId || undefined,
        page,
        size,
      },
    });

    return response.data;
  },

  // Upload a new video
  uploadVideo: async (formData, onProgress) => {
    const response = await api.post("/videos", formData, {
      onUploadProgress: (event) => {
        if (event.total) {
          const progress = Math.round((event.loaded * 100) / event.total);
          onProgress?.(progress);
        }
      },
    });
    return response.data;
  },

  // Get video by ID
  getVideoById: async (videoId) => {
    const response = await api.get(`/videos/${videoId}`);
    return response.data;
  },
};

export default videoService;
