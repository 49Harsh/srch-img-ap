import ImageCard from './ImageCard';

/**
 * ImageGrid Component
 * Renders a responsive grid of images
 */
const ImageGrid = ({ images }) => {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>
    </div>
  );
};

export default ImageGrid;
