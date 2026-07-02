import modelService from "./modelService";

const viewerService = {
  createLocalModelUrl(file) {
    return URL.createObjectURL(file);
  },

  revokeModelUrl(url) {
    if (url?.startsWith("blob:")) {
      URL.revokeObjectURL(url);
    }
  },

  async uploadAndCreateViewerModel(file) {
    const uploadResponse = await modelService.uploadModel(file);
    const model = uploadResponse.file;
    const blob = await modelService.downloadModel(model.id);

    return {
      id: model.id,
      name: model.originalFilename,
      metadata: model,
      url: URL.createObjectURL(blob),
    };
  },

  async createViewerModelFromMetadata(model) {
    const blob = await modelService.downloadModel(model.id);

    return {
      id: model.id,
      name: model.originalFilename,
      metadata: model,
      url: URL.createObjectURL(blob),
    };
  },
};

export default viewerService;
