import ButtonBase from "./ButtonBase";

const ButtonOutline = ({ children, ...props }) => {
  return (
    <ButtonBase
      {...props}
      className="border border-gray-400 text-gray-700 hover:bg-gray-100"
    >
      {children}
    </ButtonBase>
  );
};

export default ButtonOutline;
