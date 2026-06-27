import { AnimatePresence } from "framer-motion";
import TaskCard from "./TaskCard";
import SkeletonLoader from "./SkeletonLoader";
import EmptyState from "./EmptyState";

const TaskList = ({ tasks, loading, onEdit, onDelete, onAddTask, hasFilters }) => {
  if (loading) {
    return <SkeletonLoader count={6} />;
  }

  if (tasks.length === 0) {
    return <EmptyState onAddTask={onAddTask} hasFilters={hasFilters} />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
      <AnimatePresence mode="popLayout">
        {tasks.map((task, index) => (
          <TaskCard
            key={task._id}
            task={task}
            index={index}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TaskList;
