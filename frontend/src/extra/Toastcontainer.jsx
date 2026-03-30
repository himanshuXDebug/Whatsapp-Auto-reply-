import Toast from "./Toast";

export default function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="toasts">
      {toasts.map((t) => (
        <Toast key={t.id} t={t} remove={removeToast} />
      ))}
    </div>
  );
}