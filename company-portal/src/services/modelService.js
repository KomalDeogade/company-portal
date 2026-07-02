import api from "./api";

const modelService = {
  async uploadModel(file) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post("/api/models/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  async getModels() {
    const response = await api.get("/api/models");
    return response.data;
  },

  async downloadModel(id) {
    const response = await api.get(`/api/models/${id}/download`, {
      responseType: "blob",
    });
    return response.data;
  },

  async deleteModel(id) {
    await api.delete(`/api/models/${id}`);
  },
};

export default modelService;
