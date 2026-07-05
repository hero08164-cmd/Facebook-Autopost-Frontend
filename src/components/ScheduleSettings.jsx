import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

export default function ScheduleSettings() {
  const [time, setTime] = useState("18:00");
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    apiClient.get("/schedule/time").then(({ data }) => setTime(data.cronTime));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const { data } = await apiClient.put("/schedule/time", { time });
      setMessage({ type: "success", text: data.message });
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Time update nahi ho paya." });
    } finally {
      setSaving(false);
    }
  };

  const handleRunNow = async () => {
    setRunning(true);
    setMessage(null);
    try {
      const { data } = await apiClient.post("/schedule/run-now");
      setMessage({ type: "success", text: data.message });
    } catch (err) {
      setMessage({ type: "error", text: "Test run trigger nahi ho paya." });
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="card">
      <h3 className="card-title">Daily posting time</h3>
      <p className="card-desc">Roz isi time par queue se ek video uthake Facebook par post ki jayegi.</p>

      {message && (
        <div className={`banner ${message.type === "success" ? "banner-success" : "banner-error"}`}>
          {message.text}
        </div>
      )}

      <label className="field-label">Post time (24hr)</label>
      <input
        type="time"
        className="time-input"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? "Save ho raha hai…" : "Time save karo"}
        </button>
        <button className="btn btn-secondary" onClick={handleRunNow} disabled={running}>
          {running ? "Trigger ho raha hai…" : "Abhi test post karo"}
        </button>
      </div>
    </div>
  );
}
