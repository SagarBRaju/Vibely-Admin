import ButtonBase from "./ButtonBase";

const ButtonPrimary = ({ children, ...props }) => {
  return (
    <ButtonBase
      {...props}
      className="bg-orange-500 text-white hover:bg-orange-600"
    >
      {children}
    </ButtonBase>
  );
};

export default ButtonPrimary;
