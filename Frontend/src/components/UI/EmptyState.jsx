const EmptyState = ({
  title = "No students found",
  description = "Add a new student or adjust your search and filters to see records here.",
}) => {
  return (
    <div className="flex min-h-[200px] items-center justify-center px-4 py-6 sm:min-h-[240px] sm:py-8">
      <div className="max-w-md rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-6 text-center sm:px-6 sm:py-8">
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </div>
  );
};

export default EmptyState;
