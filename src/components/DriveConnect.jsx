import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

export default function DriveConnect({ onConnected }) {
  const [status, setStatus] = useState(null); // { connected, email }
  const [loading, setLoading] = useState(true);

  const fetchStatus = async () => {
    try {
      const { data } = await apiClient.get("/drive/status");
      setStatus(data);
      if (data.connected) onConnected?.();
    } catch {
      setStatus({ connected: false });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleConnect = () => {
    window.location.href = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/drive/auth`;
  };

  return (
    <div className="card">
      <h3 className="card-title">Google Drive connect</h3>
      <p className="card-desc">
        Apni Drive connect karo aur ek folder select karo — us folder ki videos direct queue me chali jayengi (Cloudinary involve nahi hoga).
      </p>

      {loading ? (
        <p className="card-desc">Status check ho raha hai…</p>
      ) : status?.connected ? (
        <div className="row-split">
          <span>
            <span className="status-dot on" />
            Connected as <strong>{status.email}</strong>
          </span>
        </div>
      ) : (
        <button className="btn btn-secondary" onClick={handleConnect}>
          Google Drive connect karo
        </button>
      )}
    </div>
  );
}
