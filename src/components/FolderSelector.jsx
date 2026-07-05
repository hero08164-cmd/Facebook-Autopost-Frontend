import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

export default function FolderSelector({ enabled, onSelected }) {
  const [folders, setFolders] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [activeFolderInfo, setActiveFolderInfo] = useState({ id: "", name: "None Selected" });
  const [loading, setLoading] = useState(false);
  const [selecting, setSelecting] = useState(false);
  const [message, setMessage] = useState(null);

  const loadFolderDetails = () => {
    if (!enabled) return;
    setLoading(true);

    // 1. Controller ke keys ke mutabik state loading
    apiClient
      .get("/drive/active-folder")
      .then(({ data }) => {
        if (data.success && data.active) {
          setActiveFolderInfo({ id: data.folderId, name: data.folderName || "Google Drive Folder" });
          setSelectedId(data.folderId);
        }
      })
      .catch((err) => console.error("Active folder fetch state error:", err));

    // 2. Fetch all folders
    apiClient
      .get("/drive/folders")
      .then(({ data }) => setFolders(data.folders || []))
      .catch(() => setMessage({ type: "error", text: "Folders load nahi ho payi." }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadFolderDetails();
  }, [enabled]);

  const handleSelect = async () => {
    if (!selectedId) return;
    setSelecting(true);
    setMessage(null);

    const selectedFolderObj = folders.find((f) => f.id === selectedId);
    const folderName = selectedFolderObj ? selectedFolderObj.name : "Unnamed Folder";

    try {
      const { data } = await apiClient.post("/drive/switch-folder", { 
        folderId: selectedId,
        folderName: folderName
      });
      
      setMessage({ type: "success", text: data.message || "Folder queue sync updated!" });
      setActiveFolderInfo({ id: selectedId, name: folderName });
      onSelected?.();
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Folder load/switch nahi ho paya." });
    } finally {
      setSelecting(false);
    }
  };

  if (!enabled) return null;

  return (
    <div className="card">
      <h3 className="card-title">📁 Google Drive Source Manager</h3>
      
      <div style={{ 
        backgroundColor: "#f0f7ff", 
        border: "1px solid #d0e7ff", 
        padding: "10px", 
        borderRadius: "6px", 
        marginBottom: "14px" 
      }}>
        <span style={{ fontSize: "11px", fontWeight: "bold", color: "#1d4ed8", display: "block", textTransform: "uppercase" }}>
          Abhi Active Source Folder:
        </span>
        <strong style={{ fontSize: "14px", color: "#1e293b" }}>{activeFolderInfo.name}</strong>
        {activeFolderInfo.id && <p style={{ fontSize: "10px", color: "#94a3b8", margin: "2px 0 0 0" }}>ID: {activeFolderInfo.id}</p>}
      </div>

      <p className="card-desc">Folder ki videos poori hone par naya source select karein:</p>

      {message && (
        <div className={`banner ${message.type === "success" ? "banner-success" : "banner-error"}`}>
          {message.text}
        </div>
      )}

      {loading ? (
        <p className="card-desc">Folders status load ho raha hai…</p>
      ) : (
        <>
          <select
            className="select-input"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            <option value="">-- Naya Folder select karo --</option>
            {folders.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>

          <div style={{ marginTop: 14 }}>
            <button
              className="btn btn-primary"
              disabled={!selectedId || selecting}
              onClick={handleSelect}
            >
              {selecting ? "Folder switch ho raha hai…" : "Folder Source Update Karo"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}