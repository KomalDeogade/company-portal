import viewerService from "../../../services/viewerService";
import { DEFAULT_SAMPLE_MODEL } from "../utils/viewerConfig";

const modelSourceService = {
  getDefaultModel() {
    return {
      ...DEFAULT_SAMPLE_MODEL,
      source: "sample",
    };
  },

  createLocalUpload(file) {
    return {
      id: `local-${crypto.randomUUID()}`,
      name: file.name,
      source: "local",
      url: viewerService.createLocalModelUrl(file),
      metadata: {
        originalFilename: file.name,
        sizeBytes: file.size,
        contentType: file.type || "application/octet-stream",
      },
    };
  },

  async createBackendModel(modelMetadata) {
    const model = await viewerService.createViewerModelFromMetadata(modelMetadata);

    return {
      ...model,
      source: "backend",
    };
  },

  dispose(model) {
    viewerService.revokeModelUrl(model?.url);
  },
};

export default modelSourceService;
