import api from "@/lib/api";

const dashboardSubscriptionService = {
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
};

export default dashboardSubscriptionService;
