import Input from "../UI/Input.jsx";

const FilterBar = ({ value, onChange }) => {
  return (
    <Input
      id="student-course-filter"
      label="Course Filter"
      value={value}
      onChange={onChange}
      placeholder="Exact course name"
      helperText="Matches the backend course field exactly."
    />
  );
};

export default FilterBar;
