import api from "@/lib/api";

const BASE_URL = "/dashboard/videos";
const BASE_URL_STATISTIC = "/dashboard/statistics";

const dashboardVideoService = {

  // Fetching videos 
  getMyVideos: async ({
      keyword = "",
      visibility,
      status,
      page = 0,
      size = 10,
  } = {}) => {
      const response = await api.get(BASE_URL, {
          params: {
              keyword: keyword.trim() || undefined,
              visibility: visibility || undefined,
              status: status || undefined,
              page,
              size,
          },
      });

      return response.data;
  },

  getRecentVideos: async (limit = 5) => {
    const response = await api.get(`${BASE_URL}/recent`, {
      params: { limit },
    });
    return response.data;
  },

  // PUT: Update an existing video
  updateVideo: async (
    id,
    request,
    videoFile,
    thumbnailFile,
    onProgress
  ) => {
    const formData = new FormData();

    // JSON part: must match @RequestPart("request")
    formData.append(
      "request",
      new Blob([JSON.stringify(request)], {
        type: "application/json",
      })
    );

    // Optional video file
    if (videoFile) {
      formData.append("videoFile", videoFile);
    }

    // Optional thumbnail file
    if (thumbnailFile) {
      formData.append("thumbnailFile", thumbnailFile);
    }

    const response = await api.put(`${BASE_URL}/${id}`, formData, {
      onUploadProgress: (event) => {
        if (event.total) {
          const progress = Math.round((event.loaded * 100) / event.total);
          onProgress?.(progress);
        }
      },
    });

    return response.data;
  },

  // DELETE: Delete an existing video
  deleteVideo: async (id) => {
    const response = await api.delete(`${BASE_URL}/${id}`);
    return response.status;
  },
  getStatistics: async () => {
    const response = await api.get(`${BASE_URL_STATISTIC}`);
    return response.data;
  },
  getInteractions: async () => {
    const response = await api.get(`${BASE_URL_STATISTIC}/interactions`);
    return response.data;
  },
  getActivity: async () => {
    const response = await api.get(`${BASE_URL}/activity`);
    return response.data;
  }
};

export default dashboardVideoService;