function PropertyPanel({ model, viewerState }) {
  const metadata = model?.metadata || {};

  return (
    <section className="viewer-panel">
      <h2 className="viewer-panel__title">Properties</h2>

      <dl className="viewer-properties">
        <div>
          <dt>Name</dt>
          <dd>{model?.name || "No model selected"}</dd>
        </div>

        <div>
          <dt>Source</dt>
          <dd>{model?.source || "-"}</dd>
        </div>

        <div>
          <dt>Status</dt>
          <dd>{viewerState.message}</dd>
        </div>

        <div>
          <dt>Size</dt>
          <dd>{formatBytes(metadata.sizeBytes)}</dd>
        </div>

        <div>
          <dt>Checksum</dt>
          <dd>{metadata.checksumSha256 || "-"}</dd>
        </div>
      </dl>
    </section>
  );
}

function formatBytes(value) {
  if (!value) {
    return "-";
  }

  const units = ["B", "KB", "MB", "GB"];
  let size = value;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }

  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

export default PropertyPanel;
