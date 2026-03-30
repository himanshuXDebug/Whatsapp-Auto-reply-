import { useState } from "react";
import axios from "axios";

import "./index.css";
import { MODES, nextId, timestamp } from "./components/constants";

import ToastContainer  from "./extra/ToastContainer";
import UnavailModal    from "./extra/UnavailModal";
import Topbar          from "./components/Topbar";
import Sidebar         from "./components/Sidebar";
import StatsGrid       from "./components/StatsGrid";
import ControlPanel    from "./components/ControlPanel";
import ActivityLog     from "./components/ActivityLog";

export default function App() {
  const [mode,    setMode]    = useState("text");
  const [status,  setStatus]  = useState("Idle");
  const [loading, setLoading] = useState(false);
  const [toasts,  setToasts]  = useState([]);
  const [logs,    setLogs]    = useState([]);
  const [modal,   setModal]   = useState(null);

  /* ── toast helpers ── */
  const addToast = (type, title, msg) => {
    const id = nextId();
    setToasts((p) => [...p, { id, type, title, msg }]);
  };
  const removeToast = (id) => setToasts((p) => p.filter((t) => t.id !== id));

  /* ── log helper ── */
  const addLog = (text, kind = "d") => {
    setLogs((p) => [...p.slice(-59), { ts: timestamp(), text, kind }]);
  };

  /* ── mode selection ── */
  const handleSelectMode = (m) => {
    setMode(m.value);
    addToast("info", "Mode Updated", `Switched to ${m.label}`);
    addLog(`Mode → ${m.label}`, "d");
  };

  /* ── launch bot ── */
  const handleLaunch = async () => {
    setLoading(true);
    setStatus("Starting");
    addLog("Connecting to localhost:3000…", "w");
    addToast("info", "Initializing", "Sending request to server…");

    try {
      await axios.post("http://localhost:3000/start", { mode });
      setStatus("Running");
      addLog(`Bot started — mode: [${mode}]`, "s");
      addToast("success", "Bot Started", `Running in ${mode} mode`);
    } catch {
      setStatus("Error");
      addLog("Connection failed — localhost:3000 unreachable", "e");
      addToast("error", "Connection Failed", "Could not reach localhost:3000");
    } finally {
      setLoading(false);
    }
  };

  const modeLabel = MODES.find((m) => m.value === mode)?.label ?? mode;

  return (
    <>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {modal && <UnavailModal item={modal} onClose={() => setModal(null)} />}

      <div className="layout">
        <Topbar status={status} />

        <Sidebar onUnavail={(item) => setModal(item)} />

        <main className="main">
          <div className="page-header">
            <div>
              <div className="page-title">Bot Control</div>
              <div className="page-sub">Configure mode and launch your WhatsApp automation</div>
            </div>
            <div className="header-pill">v1.0.0</div>
          </div>

          <StatsGrid status={status} modeLabel={modeLabel} />

          <ControlPanel
            mode={mode}
            status={status}
            loading={loading}
            modeLabel={modeLabel}
            onSelectMode={handleSelectMode}
            onLaunch={handleLaunch}
          />

          <ActivityLog logs={logs} onClear={() => setLogs([])} />
        </main>
      </div>
    </>
  );
}