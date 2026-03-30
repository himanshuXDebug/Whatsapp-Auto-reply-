export default function UnavailModal({ item, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">{item.icon}</div>
        <div className="modal-title">{item.label} — Not Available</div>
        <div className="modal-desc">
          This section is currently under development and will be available in
          a future release. Stay tuned for updates.
        </div>
        <div className="modal-tag">COMING SOON</div>
        <button className="modal-close" onClick={onClose}>
          Got it, dismiss
        </button>
      </div>
    </div>
  );
}