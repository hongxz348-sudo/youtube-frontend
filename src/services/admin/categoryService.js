import api from "@/lib/api";

const BASE_URL = "/admin/categories";

const categoryService = {
  getCategories: async () => {
    const response = await api.get(BASE_URL);
    return response.data;
  },

  createCategory: async ({ name, description }) => {
    const response = await api.post(BASE_URL, {
      name,
      description,
    });
    return response.data;
  },

  updateCategory: async (id, { name, description }) => {
    const response = await api.put(`${BASE_URL}/${id}`, {
      name,
      description,
    });
    return response.data;
  },

  deleteCategory: async (id) => {
    const response = await api.delete(`${BASE_URL}/${id}`);
    return response.status;
  },
};

export default categoryService;
