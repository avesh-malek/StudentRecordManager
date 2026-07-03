import Button from "../UI/Button.jsx";
import Input from "../UI/Input.jsx";

const StudentForm = ({
  formData,
  fieldErrors,
  serverErrors,
  onChange,
  onSubmit,
  onReset,
  loading,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-4 py-4 sm:px-6 sm:py-4">
        <h2 className="text-base font-semibold text-slate-900 sm:text-lg">Add Student</h2>
        <p className="mt-1 text-sm text-slate-500">
          Create a new student record with backend validation.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 px-4 py-4 sm:px-6 sm:py-5">
        {serverErrors.length > 0 ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            <p className="font-semibold">Validation failed</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {serverErrors.map((message, index) => (
                <li key={`${message}-${index}`}>{message}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="student-name"
            label="Name"
            value={formData.name}
            onChange={onChange("name")}
            placeholder="Enter student name"
            error={fieldErrors.name}
          />
          <Input
            id="student-roll-number"
            label="Roll Number"
            type="number"
            value={formData.rollNumber}
            onChange={onChange("rollNumber")}
            placeholder="Enter roll number"
            error={fieldErrors.rollNumber}
          />
          <Input
            id="student-course"
            label="Course"
            value={formData.course}
            onChange={onChange("course")}
            placeholder="Enter course"
            error={fieldErrors.course}
          />
          <Input
            id="student-age"
            label="Age"
            type="number"
            value={formData.age}
            onChange={onChange("age")}
            placeholder="Enter age"
            error={fieldErrors.age}
          />
          <Input
            id="student-standard"
            label="Standard"
            value={formData.standard}
            onChange={onChange("standard")}
            placeholder="Enter standard"
            error={fieldErrors.standard}
          />
          <Input
            id="student-division"
            label="Division"
            value={formData.division}
            onChange={onChange("division")}
            placeholder="Enter division"
            error={fieldErrors.division}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" loading={loading} className="w-full sm:w-auto">
            Save Student
          </Button>
          <Button
            variant="secondary"
            onClick={onReset}
            disabled={loading}
            className="w-full sm:w-auto"
          >
            Reset
          </Button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
