import { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <div className="relative min-h-screen bg-app bg-grid bg-mesh transition-colors duration-500 overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl animate-float" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-violet-500/10 blur-3xl animate-float-delayed" />
        <div className="absolute -bottom-32 left-1/3 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl animate-float" />
      </div>

      <div className="relative z-10">
        <Home darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />
      </div>

      <ToastContainer
        position="bottom-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={darkMode ? "dark" : "light"}
        toastClassName="!rounded-xl !shadow-lg !text-sm !border !border-slate-200/50 dark:!border-slate-700/50"
        className="!w-full sm:!w-auto !px-2 sm:!px-0"
      />
    </div>
  );
}

export default App;
