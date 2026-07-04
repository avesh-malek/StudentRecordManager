import { memo } from "react";
import Button from "../UI/Button.jsx";

const StudentRow = ({ student, onDelete }) => {
  return (
    <tr className="border-b border-slate-200 last:border-0 hover:bg-slate-50/80">
      <td className="px-4 py-3 text-sm font-medium text-slate-900">{student.name}</td>
      <td className="px-4 py-3 text-sm text-slate-600">{student.rollNumber}</td>
      <td className="px-4 py-3 text-sm text-slate-600">{student.course}</td>
      <td className="px-4 py-3 text-sm text-slate-600">{student.age}</td>
      <td className="px-4 py-3 text-sm text-slate-600">{student.standard}</td>
      <td className="px-4 py-3 text-sm text-slate-600">{student.division}</td>
      <td className="px-4 py-3 text-right">
        <Button variant="danger" onClick={() => onDelete(student)} className="px-3 py-1.5 text-xs">
          Delete
        </Button>
      </td>
    </tr>
  );
};

export default memo(StudentRow);
