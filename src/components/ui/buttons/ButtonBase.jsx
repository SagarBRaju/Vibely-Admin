const ButtonBase = ({ children, onClick, className = "", type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        px-5
        py-2
        rounded
        font-semibold
        transition
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default ButtonBase;
