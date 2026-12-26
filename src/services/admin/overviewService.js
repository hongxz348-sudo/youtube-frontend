import api from "@/lib/api";

const overviewService = {
  getOverview: async () => {
    const response = await api.get("/admin/overview");
    return response.data;
  },
};

export default overviewService;
