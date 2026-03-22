const CardSkeleton = () => {
  return (
    <div className="animate-pulse bg-white shadow rounded-lg p-6">
      <div className="h-4 bg-gray-300 rounded w-1/3 mb-4" />

      <div className="h-8 bg-gray-300 rounded w-1/2" />
    </div>
  );
};

export default CardSkeleton;
