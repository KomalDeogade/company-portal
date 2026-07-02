function Loading({ message }) {
  return (
    <div className="viewer-loading" role="status">
      <div className="viewer-loading__spinner" />
      <span>{message || "Loading IFC model..."}</span>
    </div>
  );
}

export default Loading;
