import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

export default function FacebookConnect() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStatus = () => {
    setLoading(true);
    apiClient
      .get("/auth/facebook/status")
      .then(({ data }) => setStatus(data))
      .catch(() => setStatus({ connected: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  return (
    <div className="card">
      <h3 className="card-title">Facebook Automation Sync</h3>
      <p className="card-desc">
        Tumhare saare Facebook tokens aur Page configurations ab backend ke `.env` file se secure tarike se manage ho rahe hain.
      </p>

      {loading ? (
        <p className="card-desc">Status check ho raha hai…</p>
      ) : status?.connected ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <span className="status-dot on" />
            <span>
              Connected Page: <strong>{status.pageName || "FilmyTv"}</strong>
            </span>
          </div>
          {status.pageId && (
            <p className="card-desc" style={{ fontSize: "12px", marginTop: 4 }}>
              <strong>Page ID (Backend Configured):</strong> {status.pageId}
            </p>
          )}
          <div className="banner banner-success" style={{ marginTop: 12 }}>
            ✅ System active hai aur backend environment variables ke sath connected hai!
          </div>
        </div>
      ) : (
        <div className="banner banner-error" style={{ marginTop: 12 }}>
          ⚠️ Facebook credentials active nahi hain. Apne backend server ki `.env` file me `FB_PAGE_ID` aur `FB_PAGE_ACCESS_TOKEN` check karein.
        </div>
      )}

      <button
        className="btn btn-primary"
        style={{ marginTop: 16 }}
        onClick={fetchStatus}
        disabled={loading}
      >
        {loading ? "Checking status..." : "Refresh Status"}
      </button>
    </div>
  );
}