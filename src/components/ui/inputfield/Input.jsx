const Input = ({
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  className = "",
}) => {
  return (
    <input
      type={type}
      name={name}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      className={`
        w-full
        px-4
        py-2
        rounded
        bg-gray-200
        text-gray-800
        focus:outline-none
        focus:ring-2
        focus:ring-orange-400
        ${className}
      `}
    />
  );
};

export default Input;
