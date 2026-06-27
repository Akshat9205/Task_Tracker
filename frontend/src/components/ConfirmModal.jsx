import { motion, AnimatePresence } from "framer-motion";
import { FiAlertTriangle, FiX } from "react-icons/fi";

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, loading = false }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none"
          >
            <div className="glass-card p-4 sm:p-6 max-w-md w-full pointer-events-auto shadow-2xl rounded-t-2xl sm:rounded-2xl safe-bottom">
              <div className="flex items-start justify-between mb-4 gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-50 dark:bg-red-950/40 flex items-center justify-center flex-shrink-0">
                    <FiAlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                  </div>
                  <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white pt-1">
                    {title}
                  </h3>
                </div>
                <button onClick={onClose} className="btn-icon flex-shrink-0">
                  <FiX className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 break-words">{message}</p>

              <div className="flex flex-col-reverse xs:flex-row gap-2 sm:gap-3">
                <button onClick={onClose} className="btn-secondary flex-1 py-2.5" disabled={loading}>
                  Cancel
                </button>
                <button
                  onClick={onConfirm}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium text-sm transition-colors disabled:opacity-50 active:scale-[0.98]"
                >
                  {loading ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ConfirmModal;
