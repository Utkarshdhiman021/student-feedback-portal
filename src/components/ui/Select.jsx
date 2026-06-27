function Select({
  options = [],
  ...props
}) {
  return (
    <select
      {...props}
      className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
    >
      {options.map((option) => (
        <option
          key={option.value}
          value={option.value}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default Select;