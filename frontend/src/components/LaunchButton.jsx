export default function LaunchButton({ status, loading, modeLabel, onClick }) {
  const isRunning = status === "Running";

  return (
    <button
      className={`launch-btn${isRunning ? " running" : ""}`}
      onClick={onClick}
      disabled={loading || isRunning}
    >
      <div className="launch-btn-inner">
        {loading ? (
          <>
            <div className="spinner" />
            <div className="launch-text">
              <span className="launch-text-main">Starting bot…</span>
              <span className="launch-text-sub">Connecting to server</span>
            </div>
          </>
        ) : isRunning ? (
          <>
            <div className="launch-icon">●</div>
            <div className="launch-text">
              <span className="launch-text-main">Bot is Running</span>
              <span className="launch-text-sub">Mode: {modeLabel}</span>
            </div>
          </>
        ) : (
          <>
            <div className="launch-icon">▶</div>
            <div className="launch-text">
              <span className="launch-text-main">Launch Bot</span>
              <span className="launch-text-sub">POST → localhost:3000/start</span>
            </div>
          </>
        )}
      </div>
    </button>
  );
}