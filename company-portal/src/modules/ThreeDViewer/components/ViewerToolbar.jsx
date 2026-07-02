function ViewerToolbar({
  hasModel,
  isWireframeEnabled,
  onFitModel,
  onResetCamera,
  onToggleFullscreen,
  onToggleWireframe,
}) {
  return (
    <div className="three-d-viewer__toolbar" aria-label="3D viewer tools">
      <button
        className="three-d-viewer__tool-button"
        type="button"
        onClick={onFitModel}
        disabled={!hasModel}
      >
        Fit Model
      </button>

      <button
        className="three-d-viewer__tool-button"
        type="button"
        onClick={onResetCamera}
        disabled={!hasModel}
      >
        Reset Camera
      </button>

      <button
        className="three-d-viewer__tool-button"
        type="button"
        onClick={onToggleFullscreen}
        disabled={!hasModel}
      >
        Fullscreen
      </button>

      <button
        className={`three-d-viewer__tool-button ${
          isWireframeEnabled ? "three-d-viewer__tool-button--active" : ""
        }`}
        type="button"
        onClick={onToggleWireframe}
        disabled={!hasModel}
      >
        Wireframe
      </button>
    </div>
  );
}

export default ViewerToolbar;
