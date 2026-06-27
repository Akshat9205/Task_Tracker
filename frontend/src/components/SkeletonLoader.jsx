const SkeletonLoader = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="glass-card p-4 sm:p-5 animate-pulse border-l-4 border-l-slate-200 dark:border-l-slate-700"
        >
          <div className="flex flex-col gap-2 mb-3">
            <div className="h-4 sm:h-5 bg-slate-200 dark:bg-slate-700 rounded-lg w-3/4" />
            <div className="flex gap-2">
              <div className="h-5 w-14 bg-slate-200 dark:bg-slate-700 rounded-full" />
              <div className="h-5 w-20 bg-slate-200 dark:bg-slate-700 rounded-full" />
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full" />
            <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
          </div>
          <div className="flex gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="h-9 flex-1 bg-slate-200 dark:bg-slate-700 rounded-xl" />
            <div className="h-9 flex-1 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
