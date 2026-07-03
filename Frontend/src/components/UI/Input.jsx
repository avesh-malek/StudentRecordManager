const Input = ({
  label,
  id,
  as = "input",
  type = "text",
  value,
  onChange,
  options = [],
  placeholder = "",
  error = "",
  helperText = "",
  className = "",
  inputClassName = "",
  ...props
}) => {
  const sharedFieldClasses =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:text-sm";

  return (
    <label className={`block ${className}`} htmlFor={id}>
      {label ? <span className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</span> : null}
      {as === "select" ? (
        <select
          id={id}
          value={value}
          onChange={onChange}
          className={`${sharedFieldClasses} ${inputClassName}`}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${sharedFieldClasses} ${inputClassName}`}
          {...props}
        />
      )}
      {helperText ? <p className="mt-1 text-xs text-slate-500">{helperText}</p> : null}
      {error ? <p className="mt-1 text-xs font-medium text-red-600">{error}</p> : null}
    </label>
  );
};

export default Input;
