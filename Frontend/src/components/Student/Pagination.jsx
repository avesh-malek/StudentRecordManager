import Button from "../UI/Button.jsx";

const Pagination = ({ currentPage, totalPages, totalStudents, onPageChange }) => {
  const hasPages = totalPages > 0;
  const hasPrevious = hasPages && currentPage > 1;
  const hasNext = hasPages && currentPage < totalPages;

  const pageText = hasPages ? `Page ${currentPage} of ${totalPages}` : "No pages";

  return (
    <div className="flex flex-col gap-4 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-700">{pageText}</p>
        <p className="text-sm text-slate-500">{totalStudents} total students</p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <Button
          variant="secondary"
          onClick={() => onPageChange(1)}
          disabled={!hasPrevious}
          className="w-full whitespace-nowrap"
        >
          First
        </Button>
        <Button
          variant="secondary"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevious}
          className="w-full whitespace-nowrap"
        >
          Previous
        </Button>
        <Button
          variant="secondary"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNext}
          className="w-full whitespace-nowrap"
        >
          Next
        </Button>
        <Button
          variant="secondary"
          onClick={() => onPageChange(totalPages)}
          disabled={!hasNext}
          className="w-full whitespace-nowrap"
        >
          Last
        </Button>
      </div>
    </div>
  );
};

export default Pagination;
