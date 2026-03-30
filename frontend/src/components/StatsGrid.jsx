export default function StatsGrid({ status, modeLabel }) {
  const statusColor =
    status === "Running" ? "var(--accent)" :
    status === "Error"   ? "var(--red)"    : "var(--text)";

  return (
    <div className="stats-grid">
      <div className="stat-card green">
        <div className="stat-label">Bot Status</div>
        <div className="stat-value" style={{ color: statusColor, fontSize: 16 }}>
          {status}
        </div>
        <div className="stat-sub">Process state</div>
      </div>

      <div className="stat-card blue">
        <div className="stat-label">Active Mode</div>
        <div className="stat-value" style={{ fontSize: 15 }}>{modeLabel}</div>
        <div className="stat-sub">Response type</div>
      </div>

      <div className="stat-card amber">
        <div className="stat-label">Endpoint</div>
        <div
          className="stat-value"
          style={{ fontSize: 12, fontFamily: "var(--mono)", paddingTop: 3 }}
        >
          localhost:3000
        </div>
        <div className="stat-sub">Target server</div>
      </div>
    </div>
  );
}