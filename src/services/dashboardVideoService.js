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

  // PUT: Update an existing video
  updateVideo: async (id, request, videoFile, thumbnailFile) => {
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

    const response = await api.put(`${BASE_URL}/${id}`,
      formData
    );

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
  }
};

export default dashboardVideoService;