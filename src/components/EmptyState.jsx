/**
 * EmptyState Component
 * Displays a message when no results are found or initial state
 */
const EmptyState = ({ searchQuery }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-gray-400 mb-4">
        <svg
          className="w-24 h-24 mx-auto"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
      {searchQuery ? (
        <>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No results found for "{searchQuery}"
          </h3>
          <p className="text-gray-500 text-center">
            Try searching for something else or use different keywords
          </p>
        </>
      ) : (
        <>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Start exploring images
          </h3>
          <p className="text-gray-500 text-center">
            Enter a search term above to discover beautiful images from Pixabay
          </p>
        </>
      )}
    </div>
  );
};

export default EmptyState;
