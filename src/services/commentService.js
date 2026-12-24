import api from "@/lib/api";

const commentService = {
  getDashboardComments: async ({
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

  replyToDashboardComment: async (commentId, content) => {
    const response = await api.post(
      `/dashboard/comments/${commentId}/replies`,
      { content }
    );
    return response.data;
  },

  removeDashboardComment: async (commentId) => {
    const response = await api.delete(
      `/dashboard/comments/${commentId}`
    );
    return response.data;
  },

  getByVideo: async (videoId) => {
    const response = await api.get("/comments", {
      params: { videoId },
    });
    return response.data;
  },

  create: async ({ videoId, content, parentCommentId }) => {
    const response = await api.post("/comments", {
      videoId,
      content,
      ...(parentCommentId ? { parentCommentId } : {}),
    });
    return response.data;
  },

  getReplies: async (commentId) => {
    const response = await api.get(`/comments/${commentId}/replies`);
    return response.data;
  },

  update: async (commentId, content) => {
    const response = await api.put(`/comments/${commentId}`, { content });
    return response.data;
  },

  remove: async (commentId) => {
    const response = await api.delete(`/comments/${commentId}`);
    return response.data;
  },
};

export default commentService;
