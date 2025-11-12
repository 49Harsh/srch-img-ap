import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import ImageGrid from './components/ImageGrid';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import EmptyState from './components/EmptyState';
import { searchImages } from './services/pixabayApi';

/**
 * Main App Component
 * Pixabay Image Search Application
 */
function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [totalResults, setTotalResults] = useState(0);

  const handleSearch = async (query) => {
    setIsLoading(true);
    setError(null);
    setSearchQuery(query);

    try {
      const result = await searchImages(query, 1, 24);
      setImages(result.images);
      setTotalResults(result.totalHits);

      if (result.images.length === 0) {
        setError('No images found for your search query.');
      }
    } catch (err) {
      setError(err.message);
      setImages([]);
      setTotalResults(0);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Pixabay Image Search
            </h1>
            <p className="text-gray-600">
              Discover millions of free stock photos and images
            </p>
          </div>
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Results Count */}
        {!isLoading && totalResults > 0 && (
          <div className="text-center mb-6">
            <p className="text-gray-600">
              Found <span className="font-semibold text-gray-800">{totalResults.toLocaleString()}</span> results
              {searchQuery && (
                <>
                  {' '}for <span className="font-semibold text-gray-800">"{searchQuery}"</span>
                </>
              )}
            </p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && <LoadingSpinner />}

        {/* Error State */}
        {error && !isLoading && <ErrorMessage message={error} />}

        {/* Empty State */}
        {!isLoading && !error && images.length === 0 && (
          <EmptyState searchQuery={searchQuery} />
        )}

        {/* Image Grid */}
        {!isLoading && !error && images.length > 0 && (
          <ImageGrid images={images} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-gray-600 text-sm">
            <p>
              Powered by{' '}
              <a
                href="https://pixabay.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Pixabay API
              </a>
            </p>
            <p className="mt-2 text-xs text-gray-500">
              All images are licensed under the Pixabay License
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
