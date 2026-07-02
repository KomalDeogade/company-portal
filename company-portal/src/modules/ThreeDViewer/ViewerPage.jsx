import { useCallback, useEffect, useRef, useState } from "react";

import IFCViewer from "./components/IFCViewer";
import ViewerSidebar from "./components/ViewerSidebar";
import ViewerToolbar from "./components/ViewerToolbar";
import modelSourceService from "./services/modelSourceService";
import "./styles/threeDViewer.css";

const INITIAL_SAMPLE_MODEL = modelSourceService.getDefaultModel();
const INITIAL_MODELS = [INITIAL_SAMPLE_MODEL];

function ViewerPage() {
  const modelsRef = useRef(INITIAL_MODELS);
  const [models, setModels] = useState(() => INITIAL_MODELS);
  const [activeModelId, setActiveModelId] = useState(() => INITIAL_SAMPLE_MODEL.id);
  const [fitRequest, setFitRequest] = useState(0);
  const [fullscreenRequest, setFullscreenRequest] = useState(0);
  const [resetRequest, setResetRequest] = useState(0);
  const [isWireframeEnabled, setIsWireframeEnabled] = useState(false);
  const [viewerState, setViewerState] = useState({
    state: "idle",
    message: "Ready",
  });

  const activeModel = models.find((model) => model.id === activeModelId) || null;

  useEffect(() => {
    return () => {
      modelsRef.current.forEach(modelSourceService.dispose);
    };
  }, []);

  const handleViewerStateChange = useCallback((nextState) => {
    setViewerState(nextState);
  }, []);

  const handleFileSelect = (file) => {
    const uploadedModel = modelSourceService.createLocalUpload(file);

    setModels((currentModels) => {
      const modelToReplace = currentModels.find((model) => model.id === activeModelId);

      if (modelToReplace?.source === "local") {
        modelSourceService.dispose(modelToReplace);
      }

      const nextModels = [
        uploadedModel,
        ...currentModels.filter((model) => model.id !== modelToReplace?.id),
      ];

      modelsRef.current = nextModels;
      return nextModels;
    });

    setActiveModelId(uploadedModel.id);
    setIsWireframeEnabled(false);
  };

  return (
    <section className="viewer-page">
      <ViewerSidebar
        activeModel={activeModel}
        models={models}
        onFileSelect={handleFileSelect}
        onSelectModel={setActiveModelId}
        viewerState={viewerState}
      />

      <main className="viewer-workspace">
        <ViewerToolbar
          hasModel={Boolean(activeModel?.url)}
          isWireframeEnabled={isWireframeEnabled}
          onFitModel={() => setFitRequest((request) => request + 1)}
          onResetCamera={() => setResetRequest((request) => request + 1)}
          onToggleFullscreen={() => setFullscreenRequest((request) => request + 1)}
          onToggleWireframe={() => setIsWireframeEnabled((enabled) => !enabled)}
        />

        <IFCViewer
          activeModel={activeModel}
          fitRequest={fitRequest}
          fullscreenRequest={fullscreenRequest}
          isWireframeEnabled={isWireframeEnabled}
          onViewerStateChange={handleViewerStateChange}
          resetRequest={resetRequest}
          viewerState={viewerState}
        />
      </main>
    </section>
  );
}

export default ViewerPage;
