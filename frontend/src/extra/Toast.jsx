import { useState, useEffect } from "react";

export default function Toast({ t, remove }) {
  const [out, setOut] = useState(false);

  const bye = () => {
    setOut(true);
    setTimeout(() => remove(t.id), 230);
  };

  useEffect(() => {
    const x = setTimeout(bye, 3600);
    return () => clearTimeout(x);
  }, []);

  const icons = { success: "✓", info: "i", warn: "!", error: "✕" };

  return (
    <div className={`toast${out ? " exit" : ""}`}>
      <div className={`toast-bar ${t.type}`} />
      <div className={`toast-ic ${t.type}`}>{icons[t.type]}</div>
      <div className="toast-body">
        <div className="toast-title">{t.title}</div>
        <div className="toast-msg">{t.msg}</div>
      </div>
      <button className="toast-x" onClick={bye}>×</button>
    </div>
  );
}