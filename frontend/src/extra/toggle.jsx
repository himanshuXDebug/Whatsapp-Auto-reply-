export default function Toggle({ on, disabled }) {
  return (
    <div className={`toggle-wrap${on ? " on" : ""}${disabled ? " disabled-toggle" : ""}`}>
      <div className="toggle-knob" />
    </div>
  );
}