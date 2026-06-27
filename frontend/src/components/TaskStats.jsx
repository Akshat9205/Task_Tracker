import { motion } from "framer-motion";
import { FiList, FiClock, FiCheckCircle, FiTrendingUp } from "react-icons/fi";

const statCards = [
  {
    key: "total",
    label: "Total",
    fullLabel: "Total Tasks",
    icon: FiList,
    gradient: "from-indigo-500 to-violet-600",
    bg: "from-indigo-500/10 to-violet-500/5 dark:from-indigo-500/20 dark:to-violet-500/10",
    ring: "ring-indigo-500/20",
  },
  {
    key: "pending",
    label: "Pending",
    fullLabel: "Pending",
    icon: FiClock,
    gradient: "from-amber-500 to-orange-500",
    bg: "from-amber-500/10 to-orange-500/5 dark:from-amber-500/20 dark:to-orange-500/10",
    ring: "ring-amber-500/20",
  },
  {
    key: "inProgress",
    label: "Active",
    fullLabel: "In Progress",
    icon: FiTrendingUp,
    gradient: "from-blue-500 to-cyan-500",
    bg: "from-blue-500/10 to-cyan-500/5 dark:from-blue-500/20 dark:to-cyan-500/10",
    ring: "ring-blue-500/20",
  },
  {
    key: "completed",
    label: "Done",
    fullLabel: "Completed",
    icon: FiCheckCircle,
    gradient: "from-emerald-500 to-teal-500",
    bg: "from-emerald-500/10 to-teal-500/5 dark:from-emerald-500/20 dark:to-teal-500/10",
    ring: "ring-emerald-500/20",
  },
];

const TaskStats = ({ stats }) => {
  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, type: "spring", stiffness: 120 }}
              whileHover={{ y: -2 }}
              className={`relative overflow-hidden glass-card p-4 sm:p-5 ring-1 ${card.ring} group`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${card.bg} opacity-80`} />
              <div className="relative">
                <div className="flex items-start justify-between gap-2 mb-3 sm:mb-4">
                  <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <span className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white tabular-nums">
                    {stats[card.key] ?? 0}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                  <span className="sm:hidden">{card.label}</span>
                  <span className="hidden sm:inline">{card.fullLabel}</span>
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-4 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 mx-auto sm:mx-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-200 dark:text-slate-700" />
              <motion.circle
                cx="50" cy="50" r="42" fill="none" stroke="url(#progressGradient)" strokeWidth="8"
                strokeLinecap="round" strokeDasharray={`${completionRate * 2.64} 264`}
                initial={{ strokeDasharray: "0 264" }}
                animate={{ strokeDasharray: `${completionRate * 2.64} 264` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg sm:text-xl font-display font-extrabold text-indigo-600 dark:text-indigo-400 tabular-nums">
                {completionRate}%
              </span>
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h4 className="font-display font-bold text-slate-900 dark:text-white text-base sm:text-lg mb-1">
              Productivity Overview
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4">
              {stats.completed} of {stats.total} tasks completed
              {stats.inProgress > 0 && ` · ${stats.inProgress} in progress`}
            </p>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionRate}%` }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 rounded-full"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TaskStats;
