import ModeSelector from "./ModeSelector";
import LaunchButton from "./LaunchButton";

export default function ControlPanel({ mode, status, loading, modeLabel, onSelectMode, onLaunch }) {
  return (
    <div className="control-panel">
      <div className="panel-header">
        <div className="panel-icon">🤖</div>
        <div>
          <div className="panel-title">Bot Configuration</div>
          <div className="panel-desc">Toggle the response mode and launch the bot</div>
        </div>
      </div>

      <div className="panel-body">
        <ModeSelector mode={mode} onSelect={onSelectMode} />

        <LaunchButton
          status={status}
          loading={loading}
          modeLabel={modeLabel}
          onClick={onLaunch}
        />
      </div>
    </div>
  );
}