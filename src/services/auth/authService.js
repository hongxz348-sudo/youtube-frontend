import api from "@/lib/api";

const authService = {
  signIn: async (user) => {
    const response = await api.post("/auth/signin", user);
    return response.data;
  },
  signUp: async (user) => {
    const response = await api.post("/auth/signup", user);
    return response.data;
  },
  signOut: async () => {
    const response = await api.post("/auth/signout");
    return response.data;
  },
  getMe: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },
};

export default authService;