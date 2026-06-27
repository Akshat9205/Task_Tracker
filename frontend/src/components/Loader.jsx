import { motion } from "framer-motion";
import { FiLoader } from "react-icons/fi";

/**
 * Full-page or inline loading spinner.
 */
const Loader = ({ fullPage = false, message = "Loading tasks..." }) => {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      >
        <FiLoader className="w-10 h-10 text-primary-500" />
      </motion.div>
      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{message}</p>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return <div className="py-20">{content}</div>;
};

export default Loader;
