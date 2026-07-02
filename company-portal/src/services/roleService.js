import api from "./api";

const roleService = {
  async getRoles() {
    const response = await api.get("/api/roles");
    return response.data;
  },
};

export default roleService;
