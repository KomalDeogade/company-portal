import api from "./api";

const profileService = {
  async getProfile() {
    const response = await api.get("/api/profile");
    return response.data;
  },
};

export default profileService;
