const SpinnerLoader = ({ size = 40 }) => {
  return (
    <div className="flex justify-center items-center">
      <div
        style={{ width: size, height: size }}
        className="border-4 border-gray-300 border-t-orange-500 rounded-full animate-spin"
      />
    </div>
  );
};

export default SpinnerLoader;
