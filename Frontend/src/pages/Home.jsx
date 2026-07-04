import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Container from "../components/Layout/Container.jsx";
import ErrorMessage from "../components/UI/ErrorMessage.jsx";
import ConfirmDialog from "../components/UI/ConfirmDialog.jsx";
import SearchBar from "../components/Student/SearchBar.jsx";
import FilterBar from "../components/Student/FilterBar.jsx";
import SortControls from "../components/Student/SortControls.jsx";
import StudentForm from "../components/Student/StudentForm.jsx";
import StudentTable from "../components/Student/StudentTable.jsx";
import Pagination from "../components/Student/Pagination.jsx";
import useDebounce from "../hooks/useDebounce.js";
import {
  clearError,
  createStudent,
  fetchStudents,
  deleteStudent,
  setCourse,
  setLimit,
  setOrder,
  setPage,
  setSearch,
  setSortBy,
} from "../features/students/studentSlice.js";
import { INITIAL_FORM_DATA, LIMIT_OPTIONS } from "../utils/constants.js";
import {
  normalizeStudentFormData,
  validateStudentForm,
} from "../utils/validation.js";

const Home = () => {
  const dispatch = useDispatch();
  const {
    students,
    loading,
    error,
    search,
    course,
    sortBy,
    order,
    page,
    limit,
    currentPage,
    totalPages,
    totalStudents,
  } = useSelector((state) => state.students);

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [searchInput, setSearchInput] = useState(search);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverErrors, setServerErrors] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const debouncedSearchInput = useDebounce(searchInput, 500);

  useEffect(() => {
    dispatch(setPage(1));
    dispatch(clearError());
    dispatch(setSearch(debouncedSearchInput));
  }, [debouncedSearchInput, dispatch]);

  const buildQuery = (nextPage = page) => ({
    search,
    course,
    sortBy,
    order,
    page: nextPage,
    limit,
  });

  const refreshStudents = async (nextPage = page) => {
    const response = await dispatch(
      fetchStudents(buildQuery(nextPage)),
    ).unwrap();
    return response;
  };

  useEffect(() => {
    dispatch(fetchStudents(buildQuery(page)));
  }, [search, course, sortBy, order, page, limit, dispatch]);

  const handleFieldChange = (field) => (event) => {
    const { value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFieldErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  const handleSearchChange = (event) => {
    setSearchInput(event.target.value);
  };

  const handleCourseChange = (event) => {
    dispatch(setCourse(event.target.value));
    dispatch(setPage(1));
  };

  const handleSortByChange = (event) => {
    dispatch(setSortBy(event.target.value));
    dispatch(setPage(1));
  };

  const handleOrderChange = (event) => {
    dispatch(setOrder(event.target.value));
    dispatch(setPage(1));
  };

  const handleLimitChange = (event) => {
    dispatch(setLimit(Number(event.target.value)));
    dispatch(setPage(1));
  };

  const handleResetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setFieldErrors({});
    setServerErrors([]);
    dispatch(clearError());
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerErrors([]);

    const validationErrors = validateStudentForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});

    try {
      await dispatch(
        createStudent(normalizeStudentFormData(formData)),
      ).unwrap();
      handleResetForm();
      if (page !== 1) {
        dispatch(setPage(1));
      } else {
        await refreshStudents(1);
      }
    } catch (submissionError) {
      if (
        Array.isArray(submissionError.details) &&
        submissionError.details.length > 0
      ) {
        setServerErrors(submissionError.details);
      } else {
        setServerErrors([submissionError.message || "Failed to save student"]);
      }
      dispatch(clearError());
    }
  };

  const handleDeleteRequest = (student) => {
    setSelectedStudent(student);
  };

  const closeDeleteDialog = () => {
    if (!deleteLoading) {
      setSelectedStudent(null);
    }
  };

  const confirmDelete = async () => {
    if (!selectedStudent) {
      return;
    }

    setDeleteLoading(true);

    try {
      await dispatch(deleteStudent(selectedStudent._id)).unwrap();

      const refreshed = await refreshStudents(currentPage);
      if (refreshed.students.length === 0 && currentPage > 1) {
        dispatch(setPage(currentPage - 1));
      }
    } catch (deletionError) {
      // Global Redux error state already captures the failure.
    } finally {
      setDeleteLoading(false);
      setSelectedStudent(null);
    }
  };

  return (
    <Container className="py-8">
      <div className="mb-8 grid gap-4 xl:grid-cols-[1.2fr_0.8fr] xl:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Student Management
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Manage student records with a clean, backend-driven workflow
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Search, filter, sort, create, and delete students directly against
            the existing API. The table always reflects the backend response,
            including pagination and validation messages.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Total
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {totalStudents}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Current Page
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {currentPage}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Table Size
            </p>
            <div className="mt-2 flex items-center gap-2">
              <select
                value={limit}
                onChange={handleLimitChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                {LIMIT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {error ? (
        <div className="mb-6">
          <ErrorMessage messages={error} />
        </div>
      ) : null}

      <div className="grid min-w-0 gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <div className="self-start">
          <StudentForm
            formData={formData}
            fieldErrors={fieldErrors}
            serverErrors={serverErrors}
            onChange={handleFieldChange}
            onSubmit={handleSubmit}
            onReset={handleResetForm}
            loading={loading}
          />
        </div>

<div className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5">
            <div className="flex flex-col gap-6">
              <SearchBar
                value={searchInput}
                onChange={handleSearchChange}
                onClear={() => {
                  setSearchInput("");
                  dispatch(setSearch(""));
                  dispatch(setPage(1));
                }}
              />

              <div className="grid gap-4 xl:grid-cols-2">
                <FilterBar value={course} onChange={handleCourseChange} />
                <SortControls
                  sortBy={sortBy}
                  order={order}
                  onSortByChange={handleSortByChange}
                  onOrderChange={handleOrderChange}
                />
              </div>
            </div>
          </div>

          <StudentTable
            students={students}
            loading={loading}
            onDelete={handleDeleteRequest}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalStudents={totalStudents}
            onPageChange={(nextPage) => {
              if (nextPage >= 1 && nextPage <= totalPages) {
                dispatch(setPage(nextPage));
              }
            }}
          />
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(selectedStudent)}
        title="Delete student"
        description={
          selectedStudent
            ? `This will permanently remove ${selectedStudent.name} from the records.`
            : ""
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
        loading={deleteLoading}
        onConfirm={confirmDelete}
        onClose={closeDeleteDialog}
      />
    </Container>
  );
};

export default Home;
