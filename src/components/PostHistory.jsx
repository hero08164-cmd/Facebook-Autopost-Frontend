import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

export default function PostHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get("/posts/history")
      .then(({ data }) => setHistory(data.history || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="card">
      <h3 className="card-title">Post history</h3>
      <p className="card-desc">Ab tak jo videos post ho chuki hain unka record.</p>

      {loading ? (
        <p className="card-desc">Load ho raha hai…</p>
      ) : history.length === 0 ? (
        <div className="empty-state">Abhi tak koi video post nahi hui.</div>
      ) : (
        <div className="queue-list">
          {history.map((h) => (
            <div className="queue-row" key={h._id}>
              <span className="queue-title">{h.videoTitle || "Untitled"}</span>
              <span className={`tag ${h.source === "manual" ? "tag-manual" : "tag-drive"}`}>
                {h.source}
              </span>
              <span className={`tag ${h.status === "success" ? "tag-success" : "tag-failed"}`}>
                {h.status}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--paper-dim)" }}>
                {new Date(h.postedAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
