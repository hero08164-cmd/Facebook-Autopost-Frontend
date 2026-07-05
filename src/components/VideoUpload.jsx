import { useState, useRef } from "react";
import apiClient from "../api/apiClient";

export default function VideoUpload({ onUploaded }) {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [message, setMessage] = useState(null);
  const inputRef = useRef(null);

  const handleFiles = (fileList) => {
    const videoFiles = Array.from(fileList).filter((f) => f.type.startsWith("video/"));
    setFiles(videoFiles);
    setMessage(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setUploading(true);
    setMessage(null);

    const formData = new FormData();
    files.forEach((file) => formData.append("videos", file));

    try {
      const { data } = await apiClient.post("/videos/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage({
        type: "success",
        text: `${data.uploadedCount} video queue me add ho gayi${data.failedCount ? `, ${data.failedCount} fail hui` : ""}.`,
      });
      setFiles([]);
      onUploaded?.();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Upload fail ho gaya. Dobara try karo.",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="card">
      <h3 className="card-title">Manual upload</h3>
      <p className="card-desc">
        50-100 video ek sath select karo. Har video Cloudinary pe jayegi aur queue me post hone ka wait karegi.
      </p>

      {message && (
        <div className={`banner ${message.type === "success" ? "banner-success" : "banner-error"}`}>
          {message.text}
        </div>
      )}

      <div
        className={`dropzone ${dragOver ? "drag-over" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          multiple
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
        {files.length > 0 ? (
          <span>
            <strong>{files.length} video</strong> select hui — upload karne ke liye button dabao
          </span>
        ) : (
          <span>
            Videos yahan <strong>drag & drop</strong> karo, ya click karke select karo
          </span>
        )}
      </div>

      <div style={{ marginTop: 16 }}>
        <button
          className="btn btn-primary"
          disabled={files.length === 0 || uploading}
          onClick={handleUpload}
        >
          {uploading ? "Upload ho raha hai…" : `Upload karo (${files.length})`}
        </button>
      </div>
    </div>
  );
}
