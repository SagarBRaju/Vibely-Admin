import SpinnerLoader from "./SpinnerLoader";

const PageLoader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <SpinnerLoader size={50} />
    </div>
  );
};

export default PageLoader;
