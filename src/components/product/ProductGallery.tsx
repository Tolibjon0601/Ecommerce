import { useEffect, useState } from 'react';

interface ProductGalleryProps {
  images: string[];
  title: string;
}

const ProductGallery = ({ images, title }: ProductGalleryProps) => {
  const [activeImage, setActiveImage] = useState(images[0]);

  useEffect(() => {
    setActiveImage(images[0]);
  }, [images]);

  return (
    <div className="space-y-4">
      <div className="surface-card flex items-center justify-center overflow-hidden p-6">
        <img alt={title} className="h-[360px] w-full object-contain md:h-[440px]" src={activeImage} />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image) => (
          <button
            className={`surface-card overflow-hidden p-2 transition ${
              image === activeImage ? 'ring-2 ring-orange-300' : ''
            }`}
            key={image}
            onClick={() => setActiveImage(image)}
            type="button"
          >
            <img alt={`${title} preview`} className="h-20 w-full object-contain" src={image} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
