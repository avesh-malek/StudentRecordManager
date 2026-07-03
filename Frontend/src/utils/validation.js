export const validateStudentForm = (formData) => {
  const errors = {};

  const name = formData.name.trim();
  const rollNumber = String(formData.rollNumber).trim();
  const course = formData.course.trim();
  const age = String(formData.age).trim();
  const standard = formData.standard.trim();
  const division = formData.division.trim();

  if (!name) {
    errors.name = "Name is required";
  }

  if (!rollNumber) {
    errors.rollNumber = "Roll Number is required";
  } else if (!/^\d+$/.test(rollNumber)) {
    errors.rollNumber = "Roll Number must be numeric";
  }

  if (!course) {
    errors.course = "Course is required";
  }

  if (!age) {
    errors.age = "Age is required";
  } else if (!/^\d+$/.test(age) || Number(age) <= 0) {
    errors.age = "Age must be greater than 0";
  }

  if (!standard) {
    errors.standard = "Standard is required";
  }

  if (!division) {
    errors.division = "Division is required";
  }

  return errors;
};

export const normalizeStudentFormData = (formData) => ({
  name: formData.name.trim(),
  rollNumber: Number(formData.rollNumber),
  course: formData.course.trim(),
  age: Number(formData.age),
  standard: formData.standard.trim(),
  division: formData.division.trim(),
});
