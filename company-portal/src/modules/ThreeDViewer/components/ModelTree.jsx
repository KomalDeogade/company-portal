function ModelTree({ activeModelId, models, onSelectModel }) {
  return (
    <section className="viewer-panel">
      <h2 className="viewer-panel__title">Model Tree</h2>

      <div className="viewer-model-tree">
        {models.map((model) => (
          <button
            key={model.id}
            className={`viewer-model-tree__item ${
              model.id === activeModelId ? "viewer-model-tree__item--active" : ""
            }`}
            type="button"
            onClick={() => onSelectModel(model.id)}
          >
            <span className="viewer-model-tree__name">{model.name}</span>
            <span className="viewer-model-tree__source">{model.source}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default ModelTree;
