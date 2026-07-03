import EmptyState from "../UI/EmptyState.jsx";
import Loader from "../UI/Loader.jsx";
import StudentRow from "./StudentRow.jsx";

const StudentTable = ({ students, loading, onDelete }) => {
  if (loading && students.length === 0) {
    return <Loader />;
  }

  if (!loading && students.length === 0) {
    return (
      <EmptyState
        title="No student records yet"
        description="Create the first record to start managing your student data."
      />
    );
  }

  return (
    <div className="relative overflow-x-auto">
      {loading ? (
        <div className="absolute inset-x-0 top-0 z-10 flex justify-center bg-white/70 py-4">
          <Loader label="Refreshing students..." compact />
        </div>
      ) : null}
      <table className="min-w-[840px] w-full border-collapse sm:min-w-[920px]">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-left">
            <th className="px-3 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 sm:px-4 sm:tracking-[0.16em]">
              Name
            </th>
            <th className="px-3 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 sm:px-4 sm:tracking-[0.16em]">
              Roll Number
            </th>
            <th className="px-3 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 sm:px-4 sm:tracking-[0.16em]">
              Course
            </th>
            <th className="px-3 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 sm:px-4 sm:tracking-[0.16em]">
              Age
            </th>
            <th className="px-3 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 sm:px-4 sm:tracking-[0.16em]">
              Standard
            </th>
            <th className="px-3 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 sm:px-4 sm:tracking-[0.16em]">
              Division
            </th>
            <th className="px-3 py-3 text-right text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 sm:px-4 sm:tracking-[0.16em]">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {students.map((student) => (
            <StudentRow key={student._id} student={student} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
