import Input from "../UI/Input.jsx";
import Button from "../UI/Button.jsx";

const SearchBar = ({ value, onChange, onClear }) => {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
      <div className="flex-1">
        <Input
          id="student-search"
          label="Search"
          value={value}
          onChange={onChange}
          placeholder="Search by student name"
          helperText="Search is sent to the backend and debounced."
        />
      </div>
      <Button
        variant="secondary"
        onClick={onClear}
        disabled={!value}
        className="w-full lg:min-w-28 lg:w-auto"
      >
        Clear
      </Button>
    </div>
  );
};

export default SearchBar;
