import ButtonBase from "./ButtonBase";

const ButtonSecondary = ({ children, ...props }) => {
  return (
    <ButtonBase {...props} className="bg-gray-700 text-white hover:bg-gray-800">
      {children}
    </ButtonBase>
  );
};

export default ButtonSecondary;
