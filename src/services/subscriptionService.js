import api from "@/lib/api";

const subscriptionService = {
  getAll: async ({
    keyword = "",
    fromDate,
    toDate,
    page = 0,
    size = 10,
  } = {}) => {
    const response = await api.get("/dashboard/subscriptions", {
      params: {
        keyword: keyword.trim() || undefined,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        page,
        size,
      },
    });
    return response.data;
  },

  getStatus: async (channelId) => {
    const response = await api.get(`/subscriptions/${channelId}/status`);
    return response.data;
  },

  subscribe: async (channelId) => {
    const response = await api.post("/subscriptions", { channelId });
    return response.data;
  },

  unsubscribe: async (channelId) => {
    const response = await api.delete(`/subscriptions/${channelId}`);
    return response.data;
  },
};

export default subscriptionService;
