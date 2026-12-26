import api from "@/lib/api";

const BASE_URL = "/admin/users";

const userService = {
  createUser: async ({ username, email, password, role }) => {
    const response = await api.post(BASE_URL, {
      username,
      email,
      password,
      role,
    });
    return response.data;
  },

  getUsers: async ({ search = "", page = 0, size = 10 }) => {
    const response = await api.get(BASE_URL, {
      params: { search, page, size },
    });
    return response.data;
  },

  getUser: async (id) => {
    const response = await api.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  updateRole: async (id, role) => {
    const response = await api.patch(`${BASE_URL}/${id}/role`, { role });
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`${BASE_URL}/${id}`);
    return response.data;
  },
};

export default userService;
