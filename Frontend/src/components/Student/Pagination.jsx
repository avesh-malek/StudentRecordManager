import Button from "../UI/Button.jsx";

const Pagination = ({
  currentPage,
  totalPages,
  totalStudents,
  onPageChange,
}) => {
  const hasPages = totalPages > 0;
  const hasPrevious = hasPages && currentPage > 1;
  const hasNext = hasPages && currentPage < totalPages;

  const pageText = hasPages
    ? `Page ${currentPage} of ${totalPages}`
    : "No pages";

  return (
    <div className="flex flex-col gap-4 border-t border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-slate-700">{pageText}</p>
        <p className="text-sm text-slate-500">{totalStudents} total students</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 sm:justify-end">
        <Button
          variant="secondary"
          onClick={() => onPageChange(1)}
          disabled={!hasPrevious}
        >
          First
        </Button>
        <Button
          variant="secondary"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevious}
        >
          Previous
        </Button>
        <Button
          variant="secondary"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNext}
        >
          Next
        </Button>
        <Button
          variant="secondary"
          onClick={() => onPageChange(totalPages)}
          disabled={!hasNext}
        >
          Last
        </Button>
      </div>
    </div>
  );
};

export default Pagination;
