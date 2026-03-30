import { NAV } from "./constants";

export default function Sidebar({ onUnavail }) {
  return (
    <aside className="sidebar">
      <div className="nav-section-label">Main</div>

      {NAV.slice(0, 3).map((n) => (
        <button
          key={n.id}
          className={`nav-item${n.id === "control" ? " active" : ""}`}
          onClick={() => { if (!n.avail) onUnavail(n); }}
        >
          <span className="nav-icon">{n.icon}</span>
          {n.label}
          {!n.avail && <span className="nav-badge">SOON</span>}
        </button>
      ))}

      <div className="nav-divider" />
      <div className="nav-section-label">System</div>

      {NAV.slice(3).map((n) => (
        <button
          key={n.id}
          className="nav-item"
          onClick={() => { if (!n.avail) onUnavail(n); }}
        >
          <span className="nav-icon">{n.icon}</span>
          {n.label}
          {!n.avail && <span className="nav-badge">SOON</span>}
        </button>
      ))}

      <div className="nav-divider" />

      <div className="sidebar-footer">
        <div className="sidebar-footer-row">
          <div className="footer-avatar">B</div>
          <div className="footer-info">
            <div className="footer-name">Bot Admin</div>
            <div className="footer-sub">localhost:3000</div>
          </div>
        </div>
      </div>
    </aside>
  );
}