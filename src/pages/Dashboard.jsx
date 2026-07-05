import { useState } from "react";
import FacebookConnect from "../components/FacebookConnect";
import DriveConnect from "../components/DriveConnect";
import FolderSelector from "../components/FolderSelector";
import VideoUpload from "../components/VideoUpload";
import PendingQueue from "../components/PendingQueue";
import ScheduleSettings from "../components/ScheduleSettings";
import PostHistory from "../components/PostHistory";
import SprocketStrip from "../components/SprocketStrip";

const SECTIONS = [
  { id: "upload", label: "Upload & Connect" },
  { id: "queue", label: "Queue" },
  { id: "schedule", label: "Schedule" },
  { id: "history", label: "History" },
];

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("upload");
  const [driveConnected, setDriveConnected] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const bumpRefresh = () => setRefreshKey((k) => k + 1);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <svg className="brand-mark" viewBox="0 0 30 30" fill="none">
            <circle cx="15" cy="15" r="13" stroke="#f2a93b" strokeWidth="2" />
            <circle cx="15" cy="15" r="4" fill="#f2a93b" />
            <circle cx="9" cy="9" r="2" fill="#4fa6a0" />
            <circle cx="21" cy="9" r="2" fill="#4fa6a0" />
            <circle cx="9" cy="21" r="2" fill="#4fa6a0" />
            <circle cx="21" cy="21" r="2" fill="#4fa6a0" />
          </svg>
          <div>
            <div className="brand-name">Reel Queue</div>
            <div className="brand-sub">auto-post engine</div>
          </div>
        </div>

        <ul className="nav-list">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <button
                className={`nav-item ${activeSection === s.id ? "active" : ""}`}
                onClick={() => setActiveSection(s.id)}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">
          Daily 1 video · FIFO queue
          <br />
          Free-tier stack: Cloudinary + MongoDB + Drive
        </div>
      </aside>

      <main className="main">
        {activeSection === "upload" && (
          <>
            <h1 className="page-title">Upload & Connect</h1>
            <p className="page-desc">
              Video manually upload karo ya Google Drive se folder connect karo. Facebook Page bhi yahi se connect hogi.
            </p>
            <SprocketStrip />
            <FacebookConnect />
            <VideoUpload onUploaded={bumpRefresh} />
            <DriveConnect onConnected={() => setDriveConnected(true)} />
            <FolderSelector enabled={driveConnected} onSelected={bumpRefresh} />
          </>
        )}

        {activeSection === "queue" && (
          <>
            <h1 className="page-title">Queue</h1>
            <p className="page-desc">Ye videos post hone ka wait kar rahi hain, FIFO order me.</p>
            <SprocketStrip />
            <PendingQueue refreshKey={refreshKey} />
          </>
        )}

        {activeSection === "schedule" && (
          <>
            <h1 className="page-title">Schedule</h1>
            <p className="page-desc">Daily posting time set karo — change turant apply hota hai.</p>
            <SprocketStrip />
            <ScheduleSettings />
          </>
        )}

        {activeSection === "history" && (
          <>
            <h1 className="page-title">History</h1>
            <p className="page-desc">Post ho chuki videos ka record, latest sabse upar.</p>
            <SprocketStrip />
            <PostHistory />
          </>
        )}
      </main>
    </div>
  );
}
