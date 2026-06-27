import { motion } from "framer-motion";
import { FiX, FiSave } from "react-icons/fi";
import { useState, useEffect } from "react";

const PRIORITY_OPTIONS = ["Low", "Medium", "High"];
const STATUS_OPTIONS = ["Pending", "In Progress", "Completed"];
const MAX_DESCRIPTION = 1000;

const PillGroup = ({ label, options, value, onChange }) => (
  <div>
    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
      {label}
    </label>
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`pill ${value === opt ? "pill-active" : "pill-inactive"}`}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

const emptyForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

const TaskForm = ({ isOpen, onClose, onSubmit, editTask = null, loading = false }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title || "",
        description: editTask.description || "",
        priority: editTask.priority || "Medium",
        status: editTask.status || "Pending",
        dueDate: editTask.dueDate
          ? new Date(editTask.dueDate).toISOString().split("T")[0]
          : "",
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [editTask, isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    if (!form.dueDate) newErrors.dueDate = "Due date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 pointer-events-none"
      >
        <div
          className="glass-card w-full sm:max-w-lg max-h-[92vh] sm:max-h-[90vh] overflow-hidden pointer-events-auto shadow-2xl rounded-t-3xl sm:rounded-2xl flex flex-col safe-bottom border-indigo-200/30 dark:border-indigo-500/20"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex-shrink-0">
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-600 sm:hidden" />
            <div className="flex items-start justify-between gap-3 mt-2 sm:mt-0">
              <div>
                <h2 className="text-lg sm:text-xl font-display font-extrabold text-slate-900 dark:text-white">
                  {editTask ? "Edit Task" : "New Task"}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {editTask ? "Update your task details" : "Add a task to your board"}
                </p>
              </div>
              <button onClick={onClose} className="btn-icon flex-shrink-0" aria-label="Close">
                <FiX className="w-5 h-5 text-slate-500" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
            <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Title <span className="text-red-500 normal-case">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="What needs to be done?"
                  className={`input-field ${errors.title ? "!border-red-400 !ring-red-400/30" : ""}`}
                  maxLength={150}
                />
                {errors.title && <p className="mt-1.5 text-xs text-red-500">{errors.title}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Description <span className="text-red-500 normal-case">*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Add more details..."
                  rows={3}
                  maxLength={MAX_DESCRIPTION}
                  className={`input-field resize-none min-h-[90px] ${errors.description ? "!border-red-400 !ring-red-400/30" : ""}`}
                />
                <div className="flex justify-between mt-1.5">
                  {errors.description ? <p className="text-xs text-red-500">{errors.description}</p> : <span />}
                  <span className={`text-xs ${form.description.length >= MAX_DESCRIPTION ? "text-red-500" : "text-slate-400"}`}>
                    {form.description.length}/{MAX_DESCRIPTION}
                  </span>
                </div>
              </div>

              <PillGroup
                label="Priority"
                options={PRIORITY_OPTIONS}
                value={form.priority}
                onChange={(val) => setForm((p) => ({ ...p, priority: val }))}
              />

              <PillGroup
                label="Status"
                options={STATUS_OPTIONS}
                value={form.status}
                onChange={(val) => setForm((p) => ({ ...p, status: val }))}
              />

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Due Date <span className="text-red-500 normal-case">*</span>
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={handleChange}
                  className={`input-field ${errors.dueDate ? "!border-red-400 !ring-red-400/30" : ""}`}
                />
                {errors.dueDate && <p className="mt-1.5 text-xs text-red-500">{errors.dueDate}</p>}
              </div>
            </div>

            <div className="flex flex-col-reverse xs:flex-row gap-2.5 p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 flex-shrink-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm">
              <button type="button" onClick={onClose} className="btn-secondary flex-1 py-2.5">
                Cancel
              </button>
              <button type="submit" disabled={loading} className="btn-primary flex-1 py-2.5">
                <FiSave className="w-4 h-4" />
                {loading ? "Saving..." : editTask ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </>
  );
};

export default TaskForm;
