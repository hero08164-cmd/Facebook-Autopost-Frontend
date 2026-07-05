import { useEffect, useState, useCallback } from "react";
import apiClient from "../api/apiClient";
import SprocketStrip from "./SprocketStrip";

export default function PendingQueue({ refreshKey }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchQueue = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get("/videos/pending");
      setVideos(data.videos || []);
    } catch {
      setVideos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQueue();
  }, [fetchQueue, refreshKey]);

  const handleRemove = async (id) => {
    await apiClient.delete(`/videos/${id}`);
    fetchQueue();
  };

  return (
    <div className="card">
      <div className="row-split">
        <div>
          <h3 className="card-title">Queue — post hone ka intezaar</h3>
          <p className="card-desc">Sabse upar wali video sabse pehle post hogi (FIFO order).</p>
        </div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--paper-dim)" }}>
          {videos.length} pending
        </span>
      </div>

      <SprocketStrip />

      {loading ? (
        <p className="card-desc">Load ho raha hai…</p>
      ) : videos.length === 0 ? (
        <div className="empty-state">Queue khali hai. Video upload karo ya Drive folder select karo.</div>
      ) : (
        <div className="queue-list">
          {videos.map((v, i) => (
            <div className="queue-row" key={v._id}>
              <span className="reel-index">#{String(i + 1).padStart(2, "0")}</span>
              <span className="queue-title">{v.title || v.driveFileName || "Untitled video"}</span>
              <span className={`tag ${v.source === "manual" ? "tag-manual" : "tag-drive"}`}>
                {v.source}
              </span>
              <button className="btn btn-danger" onClick={() => handleRemove(v._id)}>
                Hatao
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
