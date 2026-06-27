import { FiGithub, FiHeart } from "react-icons/fi";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200/50 dark:border-slate-800/50 safe-bottom">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            © {year}{" "}
            <span className="font-display font-bold">
              Task<span className="text-gradient">Flow</span>
            </span>
            <span className="hidden xs:inline"> · Built with</span>
            <FiHeart className="inline w-3 h-3 text-red-400 mx-0.5 hidden xs:inline" />
            <span className="hidden xs:inline">MERN Stack</span>
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <FiGithub className="w-4 h-4" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
