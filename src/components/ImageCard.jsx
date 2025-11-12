import { useState } from 'react';

/**
 * ImageCard Component
 * Displays a single image with metadata and hover effects
 */
const ImageCard = ({ image }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Image Container */}
      <div className="aspect-square overflow-hidden bg-gray-200">
        {!isLoaded && (
          <div className="w-full h-full flex items-center justify-center">
            <div className="animate-pulse bg-gray-300 w-full h-full" />
          </div>
        )}
        <img
          src={image.webformatURL}
          alt={image.tags}
          className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-110 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setIsLoaded(true)}
          loading="lazy"
        />
      </div>

      {/* Overlay with Image Info */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <div className="text-white space-y-2">
          <p className="text-sm font-medium truncate">{image.tags}</p>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                </svg>
                {image.likes}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
                {image.views}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-3 bg-white">
        <div className="flex items-center gap-2">
          <img
            src={image.userImageURL || 'https://via.placeholder.com/32'}
            alt={image.user}
            className="w-8 h-8 rounded-full"
          />
          <span className="text-sm font-medium text-gray-700 truncate">
            {image.user}
          </span>
        </div>
      </div>

      {/* Link to Original Image */}
      <a
        href={image.pageURL}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-2 right-2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        title="View on Pixabay"
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  );
};

export default ImageCard;
