import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  }
);

/**
 * Task API service — all endpoints in one place.
 */
export const taskAPI = {
  /** Fetch tasks with optional filters, search, sort, and pagination */
  getAll: (params = {}) => api.get("/tasks", { params }),

  /** Fetch a single task by ID */
  getById: (id) => api.get(`/tasks/${id}`),

  /** Create a new task */
  create: (taskData) => api.post("/tasks", taskData),

  /** Update an existing task */
  update: (id, taskData) => api.put(`/tasks/${id}`, taskData),

  /** Delete a task */
  delete: (id) => api.delete(`/tasks/${id}`),

  /** Fetch task statistics summary */
  getStats: () => api.get("/tasks/stats/summary"),
};

export default api;
