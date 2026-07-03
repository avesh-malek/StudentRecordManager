import { memo } from "react";
import Button from "../UI/Button.jsx";

const StudentRow = ({ student, onDelete }) => {
  return (
    <tr className="border-b border-slate-200 last:border-0 hover:bg-slate-50/80">
      <td className="px-3 py-3 text-sm font-medium text-slate-900 sm:px-4">{student.name}</td>
      <td className="px-3 py-3 text-sm text-slate-600 sm:px-4">{student.rollNumber}</td>
      <td className="px-3 py-3 text-sm text-slate-600 sm:px-4">{student.course}</td>
      <td className="px-3 py-3 text-sm text-slate-600 sm:px-4">{student.age}</td>
      <td className="px-3 py-3 text-sm text-slate-600 sm:px-4">{student.standard}</td>
      <td className="px-3 py-3 text-sm text-slate-600 sm:px-4">{student.division}</td>
      <td className="px-3 py-3 text-right sm:px-4">
        <Button
          variant="danger"
          onClick={() => onDelete(student)}
          className="whitespace-nowrap px-3 py-1.5 text-xs"
        >
          Delete
        </Button>
      </td>
    </tr>
  );
};

export default memo(StudentRow);
