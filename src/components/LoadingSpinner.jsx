/**
 * LoadingSpinner Component
 * Displays a loading animation while data is being fetched
 */
const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      </div>
      <p className="mt-4 text-gray-600 font-medium">Loading images...</p>
    </div>
  );
};

export default LoadingSpinner;
