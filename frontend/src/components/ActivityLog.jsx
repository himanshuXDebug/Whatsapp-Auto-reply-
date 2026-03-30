import { useRef, useEffect } from "react";

export default function ActivityLog({ logs, onClear }) {
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="log-panel">
      <div className="log-header">
        <div className="log-dot" />
        <span className="log-title">Activity Log</span>
        <span className="log-count">{logs.length}</span>
        <button className="log-clear" onClick={onClear}>Clear</button>
      </div>

      <div className="log-body" ref={logRef}>
        {logs.length === 0 ? (
          <span className="log-empty">
            No activity yet — logs appear here when you start the bot
          </span>
        ) : (
          logs.map((l, i) => (
            <div key={i} className="log-entry">
              <span className="log-ts">{l.ts}</span>
              <span
                className={`log-msg${
                  l.kind === "s" ? " s" : l.kind === "e" ? " e" : l.kind === "w" ? " w" : ""
                }`}
              >
                {l.text}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}