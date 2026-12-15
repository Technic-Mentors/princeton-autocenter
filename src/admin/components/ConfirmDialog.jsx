import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({
  open,
  title = "Are you sure?",
  message,
  confirmLabel = "Delete",
  danger = true,
  onConfirm,
  onCancel,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/50 p-4"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
          >
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full ${
                danger ? "bg-red-100 text-brand-red" : "bg-brand-blue/10 text-brand-blue"
              }`}
            >
              <AlertTriangle className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-brand-navy">{title}</h3>
            {message && <p className="mt-2 text-sm text-brand-muted">{message}</p>}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={onCancel}
                className="rounded-full px-4 py-2 text-sm font-semibold text-brand-navy hover:bg-brand-light"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className={`rounded-full px-4 py-2 text-sm font-bold text-white ${
                  danger ? "bg-brand-red hover:bg-brand-red-dark" : "bg-brand-blue hover:bg-brand-blue-dark"
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
