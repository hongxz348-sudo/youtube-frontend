import api from "@/lib/api";

const dashboardCommentService = {
  getAll: async ({
    videoId,
    keyword = "",
    page = 0,
    size = 10,
  } = {}) => {
    const response = await api.get("/dashboard/comments", {
      params: {
        videoId: videoId || undefined,
        keyword: keyword.trim() || undefined,
        page,
        size,
      },
    });
    return response.data;
  },

  reply: async (commentId, content) => {
    const response = await api.post(
      `/dashboard/comments/${commentId}/replies`,
      { content }
    );
    return response.data;
  },

  remove: async (commentId) => {
    const response = await api.delete(
      `/dashboard/comments/${commentId}`
    );
    return response.data;
  },
};

export default dashboardCommentService;
