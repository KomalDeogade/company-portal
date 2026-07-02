function UploadButton({ disabled = false, onFileSelect }) {
  const inputId = "viewer-ifc-upload";

  const handleChange = (event) => {
    const [file] = event.target.files;

    if (!file) {
      return;
    }

    onFileSelect(file);
    event.target.value = "";
  };

  return (
    <div className="viewer-upload">
      <label
        className={`viewer-button viewer-button--primary ${disabled ? "viewer-button--disabled" : ""}`}
        htmlFor={inputId}
      >
        Upload IFC
      </label>

      <input
        id={inputId}
        className="viewer-upload__input"
        type="file"
        accept=".ifc,application/octet-stream"
        disabled={disabled}
        onChange={handleChange}
      />
    </div>
  );
}

export default UploadButton;
