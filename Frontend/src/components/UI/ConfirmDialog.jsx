import { useEffect } from "react";
import Button from "./Button.jsx";

const ConfirmDialog = ({
  open,
  title = "Confirm action",
  description = "Are you sure you want to continue?",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  loading = false,
  onConfirm,
  onClose,
}) => {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 px-3 py-3 sm:items-center sm:px-4 sm:py-4">
      <div className="w-full max-w-[calc(100vw-1.5rem)] rounded-t-2xl border border-slate-200 bg-white p-4 shadow-2xl max-h-[calc(100vh-1.5rem)] overflow-y-auto sm:max-w-md sm:rounded-2xl sm:p-6">
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose} className="w-full sm:w-auto">
            {cancelLabel}
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={loading} className="w-full sm:w-auto">
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
