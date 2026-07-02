import ModelTree from "./ModelTree";
import PropertyPanel from "./PropertyPanel";
import UploadButton from "./UploadButton";

function ViewerSidebar({
  activeModel,
  models,
  onFileSelect,
  onSelectModel,
  viewerState,
}) {
  return (
    <aside className="viewer-sidebar">
      <div>
        <h1 className="viewer-sidebar__title">BIM Viewer</h1>
        <p className="viewer-sidebar__subtitle">
          IFC model review workspace
        </p>
      </div>

      <UploadButton onFileSelect={onFileSelect} />

      <ModelTree
        activeModelId={activeModel?.id}
        models={models}
        onSelectModel={onSelectModel}
      />

      <PropertyPanel model={activeModel} viewerState={viewerState} />
    </aside>
  );
}

export default ViewerSidebar;
