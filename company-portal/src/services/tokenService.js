import api from "./api";
import authService from "./authService";

const tokenService = {
  async getTokenInfo() {
    const response = await api.get("/api/tokens/me");
    return response.data;
  },

  getAccessToken() {
    return authService.getToken();
  },
};

export default tokenService;
