import { FiFilter, FiChevronDown, FiX } from "react-icons/fi";

const STATUS_OPTIONS = ["All", "Pending", "In Progress", "Completed"];
const PRIORITY_OPTIONS = ["All", "Low", "Medium", "High"];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "dueDate", label: "Due Date" },
  { value: "priority", label: "Priority" },
];

const FilterBar = ({ filters, onFilterChange, onClearFilters, hasActiveFilters }) => {
  const SelectWrapper = ({ label, value, options, onChange, isObject = false }) => (
    <div className="relative w-full sm:flex-1 sm:min-w-[120px]">
      <label className="block text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="select-field text-sm py-2 w-full"
        >
          {options.map((opt) => (
            <option key={isObject ? opt.value : opt} value={isObject ? opt.value : opt}>
              {isObject ? opt.label : opt}
            </option>
          ))}
        </select>
        <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      </div>
    </div>
  );

  return (
    <div className="glass-card p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950/50 flex items-center justify-center">
            <FiFilter className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200 block">Filters</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">Refine your task list</span>
          </div>
        </div>
        {hasActiveFilters && (
          <button onClick={onClearFilters} className="btn-ghost text-indigo-600 dark:text-indigo-400">
            <FiX className="w-3.5 h-3.5" />
            Clear all
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            onClick={() => onFilterChange("status", status)}
            className={`pill ${filters.status === status ? "pill-active" : "pill-inactive"}`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="divider" />

      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        <SelectWrapper
          label="Priority"
          value={filters.priority}
          options={PRIORITY_OPTIONS}
          onChange={(val) => onFilterChange("priority", val)}
        />
        <SelectWrapper
          label="Sort By"
          value={filters.sort}
          options={SORT_OPTIONS}
          onChange={(val) => onFilterChange("sort", val)}
          isObject
        />
      </div>
    </div>
  );
};

export default FilterBar;
