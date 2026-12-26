import api from "@/lib/api";

const BASE_URL = "/admin/videos";

const videoService = {
  getVideos: async ({
    search = "",
    uploaderName,
    visibility,
    fromDate,
    toDate,
    page = 0,
    size = 10,
  } = {}) => {
    const response = await api.get(BASE_URL, {
      params: {
        search: search.trim() || undefined,
        uploaderName: uploaderName?.trim() || undefined,
        visibility: visibility || undefined,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        page,
        size,
      },
    });
    return response.data;
  },

  getVideo: async (id) => {
    const response = await api.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  updateVisibility: async (id, visibility) => {
    const response = await api.patch(`${BASE_URL}/${id}/visibility`, {
      visibility,
    });
    return response.data;
  },

  deleteVideo: async (id) => {
    const response = await api.delete(`${BASE_URL}/${id}`);
    return response.status;
  },
};

export default videoService;
