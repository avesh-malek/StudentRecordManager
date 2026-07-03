const Loader = ({ label = "Loading students...", compact = false, className = "" }) => {
  return (
    <div className={`flex items-center justify-center ${compact ? "py-4" : "min-h-[200px] sm:min-h-[240px]"} ${className}`}>
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600"
          aria-hidden="true"
        />
        <span className="text-sm font-medium text-slate-600">{label}</span>
      </div>
    </div>
  );
};

export default Loader;
