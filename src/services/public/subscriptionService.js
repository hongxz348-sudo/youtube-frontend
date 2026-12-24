import api from "@/lib/api";

const subscriptionService = {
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
