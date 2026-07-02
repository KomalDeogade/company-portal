export const CAMERA_CONFIG = {
  fieldOfView: 60,
  near: 0.1,
  far: 1000,
  position: {
    x: 8,
    y: 6,
    z: 8,
  },
};

export const GRID_CONFIG = {
  size: 20,
  divisions: 20,
  colorCenterLine: 0x64748b,
  colorGrid: 0x334155,
};

export const AXES_SIZE = 4;

export const DEFAULT_SAMPLE_MODEL = {
  id: "sample-ifc-model",
  name: import.meta.env.VITE_VIEWER_SAMPLE_IFC_NAME || "Building-Architecture.ifc",
  url: import.meta.env.VITE_VIEWER_SAMPLE_IFC_URL || "/models/Building-Architecture.ifc",
  metadata: {
    originalFilename: import.meta.env.VITE_VIEWER_SAMPLE_IFC_NAME || "Building-Architecture.ifc",
  },
};
