import { motion } from "framer-motion";
import { FiInbox, FiPlus, FiSearch } from "react-icons/fi";

const EmptyState = ({ onAddTask, hasFilters = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="glass-card flex flex-col items-center justify-center py-12 sm:py-20 px-6 text-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />

      <div className="relative mb-6 sm:mb-8">
        <div className="absolute inset-0 rounded-full bg-indigo-500/10 blur-2xl scale-150" />
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-950/60 dark:to-violet-950/40 flex items-center justify-center ring-1 ring-indigo-200/50 dark:ring-indigo-800/50">
          {hasFilters ? (
            <FiSearch className="w-9 h-9 sm:w-11 sm:h-11 text-indigo-500 dark:text-indigo-400" />
          ) : (
            <FiInbox className="w-9 h-9 sm:w-11 sm:h-11 text-indigo-500 dark:text-indigo-400" />
          )}
        </div>
      </div>

      <h3 className="relative text-lg sm:text-xl font-display font-extrabold text-slate-900 dark:text-white mb-2">
        {hasFilters ? "No matching tasks" : "Your board is empty"}
      </h3>
      <p className="relative text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-7 leading-relaxed">
        {hasFilters
          ? "Try different filters or search terms to find what you're looking for."
          : "Create your first task and start building momentum toward your goals."}
      </p>

      {!hasFilters && (
        <button onClick={onAddTask} className="relative btn-primary py-3 px-6">
          <FiPlus className="w-4 h-4" />
          Create First Task
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;
