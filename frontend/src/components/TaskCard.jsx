import { motion } from "framer-motion";
import { FiEdit2, FiTrash2, FiCalendar, FiClock, FiAlertCircle } from "react-icons/fi";

const PRIORITY_STYLES = {
  Low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 ring-emerald-200/80 dark:ring-emerald-800/50",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 ring-amber-200/80 dark:ring-amber-800/50",
  High: "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 ring-red-200/80 dark:ring-red-800/50",
};

const STATUS_STYLES = {
  Pending: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  "In Progress": "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
};

const STATUS_DOT = {
  Pending: "bg-slate-400",
  "In Progress": "bg-blue-500",
  Completed: "bg-emerald-500",
};

const PRIORITY_TOP = {
  Low: "from-emerald-500/80 to-teal-500/40",
  Medium: "from-amber-500/80 to-orange-500/40",
  High: "from-red-500/80 to-rose-500/40",
};

const formatDate = (dateStr) => {
  if (!dateStr) return "N/A";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const isOverdue = (dueDate, status) => {
  if (status === "Completed") return false;
  return new Date(dueDate) < new Date(new Date().setHours(0, 0, 0, 0));
};

const TaskCard = ({ task, index, onEdit, onDelete }) => {
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="glass-card-hover group flex flex-col h-full overflow-hidden"
    >
      <div className={`h-1 w-full bg-gradient-to-r ${PRIORITY_TOP[task.priority]}`} />

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-start gap-3 mb-3">
          <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${STATUS_DOT[task.status]}`} />
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-snug line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {task.title}
            </h3>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <span className={`badge ring-1 ${PRIORITY_STYLES[task.priority]}`}>{task.priority}</span>
              <span className={`badge ${STATUS_STYLES[task.status]}`}>{task.status}</span>
            </div>
          </div>
        </div>

        <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3 flex-1 pl-5">
          {task.description}
        </p>

        <div className="pl-5 space-y-1.5 mb-4">
          <div className={`flex items-center gap-2 text-[11px] sm:text-xs ${overdue ? "text-red-500 font-semibold" : "text-slate-500 dark:text-slate-400"}`}>
            {overdue ? <FiAlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> : <FiCalendar className="w-3.5 h-3.5 flex-shrink-0" />}
            <span>Due {formatDate(task.dueDate)}{overdue && " · Overdue"}</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-400 dark:text-slate-500">
            <FiClock className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Created {formatDate(task.createdAt)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80 mt-auto">
          <button onClick={() => onEdit(task)} className="btn-secondary flex-1 py-2 text-xs sm:text-sm" aria-label="Edit task">
            <FiEdit2 className="w-3.5 h-3.5" />
            Edit
          </button>
          <button onClick={() => onDelete(task)} className="btn-danger flex-1 py-2 text-xs sm:text-sm" aria-label="Delete task">
            <FiTrash2 className="w-3.5 h-3.5" />
            Delete
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
