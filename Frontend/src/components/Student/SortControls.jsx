import Input from "../UI/Input.jsx";
import { ORDER_OPTIONS, SORT_OPTIONS } from "../../utils/constants.js";

const SortControls = ({ sortBy, order, onSortByChange, onOrderChange }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Input
        id="student-sort-by"
        as="select"
        label="Sort By"
        value={sortBy}
        onChange={onSortByChange}
        options={SORT_OPTIONS}
      />
      <Input
        id="student-sort-order"
        as="select"
        label="Order"
        value={order}
        onChange={onOrderChange}
        options={ORDER_OPTIONS}
      />
    </div>
  );
};

export default SortControls;
