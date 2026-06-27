import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiPlus, FiCalendar } from "react-icons/fi";
import Navbar from "../components/Navbar";
import TaskStats from "../components/TaskStats";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import ConfirmModal from "../components/ConfirmModal";
import Footer from "../components/Footer";
import { taskAPI } from "../services/api";

const TASKS_PER_PAGE = 9;

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const Home = ({ darkMode, onToggleDarkMode }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [searchInput, setSearchInput] = useState("");
  const [filters, setFilters] = useState({
    search: "",
    status: "All",
    priority: "All",
    sort: "newest",
  });
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({ ...prev, search: searchInput }));
      setPagination((prev) => ({ ...prev, page: 1 }));
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const hasActiveFilters =
    filters.search || filters.status !== "All" || filters.priority !== "All";

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        sort: filters.sort,
        page: pagination.page,
        limit: TASKS_PER_PAGE,
      };
      if (filters.search) params.search = filters.search;
      if (filters.status !== "All") params.status = filters.status;
      if (filters.priority !== "All") params.priority = filters.priority;

      const { data } = await taskAPI.getAll(params);
      setTasks(data.data);
      setPagination((prev) => ({
        ...prev,
        totalPages: data.totalPages,
        total: data.total,
      }));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.page]);

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await taskAPI.getStats();
      setStats(data.data);
    } catch (error) {
      console.error("Failed to fetch stats:", error.message);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleClearFilters = () => {
    setSearchInput("");
    setFilters({ search: "", status: "All", priority: "All", sort: "newest" });
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleAddTask = () => {
    setEditTask(null);
    setFormOpen(true);
  };

  const handleEditTask = (task) => {
    setEditTask(task);
    setFormOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      setSubmitting(true);
      if (editTask) {
        await taskAPI.update(editTask._id, formData);
        toast.success("Task updated successfully!");
      } else {
        await taskAPI.create(formData);
        toast.success("Task created successfully!");
      }
      setFormOpen(false);
      setEditTask(null);
      await Promise.all([fetchTasks(), fetchStats()]);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await taskAPI.delete(deleteTarget._id);
      toast.success("Task deleted successfully!");
      setDeleteTarget(null);
      await Promise.all([fetchTasks(), fetchStats()]);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeleting(false);
    }
  };

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        taskCount={pagination.total}
        onAddTask={handleAddTask}
        darkMode={darkMode}
        onToggleDarkMode={onToggleDarkMode}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-5 sm:space-y-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden glass-card p-5 sm:p-8"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-violet-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                {getGreeting()} 👋
              </p>
              <h2 className="section-title">
                Your <span className="text-gradient">Dashboard</span>
              </h2>
              <p className="section-subtitle">
                Stay on top of deadlines, track progress, and ship work on time.
              </p>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 pt-1">
                <FiCalendar className="w-4 h-4 text-indigo-500" />
                {today}
              </div>
            </div>

            <button onClick={handleAddTask} className="btn-primary w-full lg:w-auto py-3 px-6 text-base shadow-glow">
              <FiPlus className="w-5 h-5" />
              Create New Task
            </button>
          </div>
        </motion.section>

        <TaskStats stats={stats} />

        <div className="space-y-3 sm:space-y-4">
          <div className="glass-card p-3 sm:p-4">
            <SearchBar value={searchInput} onChange={setSearchInput} />
          </div>
          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        <section>
          <div className="flex items-center justify-between mb-4 gap-3">
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white text-base sm:text-lg">
                Task Board
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {loading ? "Loading..." : `${pagination.total} task${pagination.total !== 1 ? "s" : ""} found`}
              </p>
            </div>
          </div>
          <TaskList
            tasks={tasks}
            loading={loading}
            onEdit={handleEditTask}
            onDelete={setDeleteTarget}
            onAddTask={handleAddTask}
            hasFilters={hasActiveFilters}
          />
        </section>

        {!loading && pagination.totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col xs:flex-row items-center justify-center gap-3 pt-2"
          >
            <button
              onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))}
              disabled={pagination.page <= 1}
              className="btn-secondary w-full xs:w-auto disabled:opacity-40"
            >
              <FiChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === pagination.totalPages || Math.abs(p - pagination.page) <= 1)
                .reduce((acc, p, idx, arr) => {
                  if (idx > 0 && p - arr[idx - 1] > 1) acc.push("...");
                  acc.push(p);
                  return acc;
                }, [])
                .map((item, idx) =>
                  item === "..." ? (
                    <span key={`dot-${idx}`} className="px-1 text-slate-400">…</span>
                  ) : (
                    <button
                      key={item}
                      onClick={() => setPagination((prev) => ({ ...prev, page: item }))}
                      className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all ${
                        pagination.page === item
                          ? "bg-indigo-600 text-white shadow-glow-sm"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
            </div>
            <button
              onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}
              disabled={pagination.page >= pagination.totalPages}
              className="btn-secondary w-full xs:w-auto disabled:opacity-40"
            >
              Next
              <FiChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </main>

      <Footer />

      <button
        onClick={handleAddTask}
        className="fixed bottom-6 right-4 sm:hidden z-30 w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-glow flex items-center justify-center active:scale-95 transition-transform safe-bottom"
        aria-label="Add task"
      >
        <FiPlus className="w-6 h-6" />
      </button>

      <TaskForm
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditTask(null);
        }}
        onSubmit={handleFormSubmit}
        editTask={editTask}
        loading={submitting}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        loading={deleting}
      />
    </div>
  );
};

export default Home;
