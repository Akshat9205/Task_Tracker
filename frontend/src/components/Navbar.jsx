import { motion } from "framer-motion";
import { FiCheckSquare, FiPlus, FiSun, FiMoon, FiZap } from "react-icons/fi";

const Navbar = ({ taskCount, onAddTask, darkMode, onToggleDarkMode }) => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-40 glass border-b border-white/50 dark:border-slate-800/60 safe-top"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-glow-sm">
              <FiCheckSquare className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 hover:opacity-100 transition-opacity" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-extrabold text-base sm:text-xl text-slate-900 dark:text-white truncate tracking-tight">
                Task<span className="text-gradient">Flow</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 hidden xs:flex items-center gap-1 truncate">
                <FiZap className="w-3 h-3 text-amber-500" />
                Smart task management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
                {taskCount} {taskCount === 1 ? "Task" : "Tasks"}
              </span>
            </div>

            <button onClick={onToggleDarkMode} className="btn-icon" aria-label="Toggle dark mode">
              {darkMode ? (
                <FiSun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              ) : (
                <FiMoon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
              )}
            </button>

            <button onClick={onAddTask} className="btn-primary !px-3 sm:!px-5 hidden sm:inline-flex">
              <FiPlus className="w-4 h-4 sm:w-5 sm:h-5" />
              Add Task
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
