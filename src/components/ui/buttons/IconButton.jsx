import ButtonBase from "./ButtonBase";

const ButtonIcon = ({ icon, ...props }) => {
  return (
    <ButtonBase {...props} className="bg-gray-200 hover:bg-gray-300 p-2">
      {icon}
    </ButtonBase>
  );
};

export default ButtonIcon;
