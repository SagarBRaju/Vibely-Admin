import ButtonBase from "./ButtonBase";

const ButtonDanger = ({ children, ...props }) => {
  return (
    <ButtonBase {...props} className="bg-red-500 text-white hover:bg-red-600">
      {children}
    </ButtonBase>
  );
};

export default ButtonDanger;
