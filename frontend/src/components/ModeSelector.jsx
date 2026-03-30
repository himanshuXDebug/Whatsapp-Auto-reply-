import Toggle from "../extra/Toggle";
import { MODES } from "./constants";

export default function ModeSelector({ mode, onSelect }) {
  return (
    <>
      <div className="mode-label">Response Mode</div>

      <div className="modes-list">
        {MODES.map((m) => (
          <div
            key={m.value}
            className={`mode-row${mode === m.value ? " active" : ""}${m.disabled ? " disabled" : ""}`}
            onClick={() => !m.disabled && onSelect(m)}
          >
            <span className="mode-emoji">{m.emoji}</span>
            <div className="mode-info">
              <div className="mode-name">{m.label}</div>
              <div className="mode-desc">{m.desc}</div>
            </div>
            {m.disabled ? (
              <span className="mode-soon">SOON</span>
            ) : (
              <Toggle on={mode === m.value} disabled={false} />
            )}
          </div>
        ))}
      </div>

      {mode === "both" && (
        <div className="warn-banner">
          <span className="warn-icon">⚠️</span>
          <span>
            <strong>Both mode</strong> requires your server to handle image
            generation. Ensure the /start endpoint supports it before proceeding.
          </span>
        </div>
      )}
    </>
  );
}