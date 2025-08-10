import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { MdClose } from 'react-icons/md';

const ImageContent = ({ item }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const sliderRef = useRef(null);
  const [scrollIndex, setScrollIndex] = useState(0);

  // Get images from DB or Reelly
  const mainImageObj = useMemo(() => {
    if (typeof item?.image === 'string') {
      return { src: item.image, alt: 'Property Image' };
    } else if (item?.image?.filePath) {
      return {
        src: item.image.filePath,
        alt: item.image.fileName || 'Item Image',
      };
    }
    return null;
  }, [item?.image]);

  const slideImages = useMemo(() => {
    const dbImages = Array.isArray(item?.itemSlideImages)
      ? item.itemSlideImages
          .filter(img => img?.filePath)
          .map(img => ({
            src: img.filePath,
            alt: img.fileName || 'Item Image',
          }))
      : [];

    const reellyImages = Array.isArray(item?.images)
      ? item.images.map(url => ({ src: url, alt: 'Reelly Property Image' }))
      : [];

    return [...dbImages, ...reellyImages];
  }, [item?.itemSlideImages, item?.images]);

  const imageList = useMemo(() => {
    return [...(mainImageObj ? [mainImageObj] : []), ...slideImages];
  }, [mainImageObj, slideImages]);

  const handleOpenFullscreen = img => {
    setSelectedImage(img);
    setIsFullScreen(true);
  };

  const handleCloseFullscreen = () => setIsFullScreen(false);

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      if (!sliderRef.current) return;
      const scrollWidth = sliderRef.current.scrollWidth;
      const clientWidth = sliderRef.current.clientWidth;
      const newScrollLeft = sliderRef.current.scrollLeft + clientWidth;

      if (newScrollLeft + clientWidth >= scrollWidth) {
        sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        setScrollIndex(0);
      } else {
        sliderRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
        setScrollIndex(prev => prev + 1);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [imageList]);

  // Pagination dots calculation
  const getTotalPages = () => {
    if (typeof window === 'undefined') return 1;
    const width = window.innerWidth;
    const perPage = width < 640 ? 1 : width < 1024 ? 2 : 3;
    return Math.ceil(imageList.length / perPage);
  };

  const handleDotClick = (index) => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth;
    const perPage = width < 640 ? 1 : width < 1024 ? 2 : 3;
    const scrollPosition = index * perPage * (width / perPage);
    sliderRef.current.scrollTo({ left: scrollPosition, behavior: 'smooth' });
    setScrollIndex(index);
  };

  return (
    <>
      {imageList.length > 0 && (
        <Box className="w-full px-4 relative flex flex-col items-center justify-center">
          {imageList.length === 1 ? (
            // Single Image Display
            <Box
              className="snap-start shrink-0 w-80 rounded-xl overflow-hidden cursor-pointer border border-blue-200"
              onClick={() => handleOpenFullscreen(imageList[0])}
            >
              <img
                src={imageList[0].src}
                alt={imageList[0].alt}
                className="object-cover hover:scale-105 transition-transform"
                loading="lazy"
              />
            </Box>
          ) : (
            // Slider Display
            <>
              <Box
                ref={sliderRef}
                className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide snap-x snap-mandatory"
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
                {imageList.map((img, idx) => (
                  <Box
                    key={idx}
                    className="snap-start shrink-0 w-[100%] sm:w-[48%] lg:w-[30%] rounded-xl overflow-hidden cursor-pointer border border-blue-200"
                    onClick={() => handleOpenFullscreen(img)}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-[280px] object-cover hover:scale-105 transition-transform"
                      loading="lazy"
                    />
                  </Box>
                ))}
              </Box>

              {/* Pagination Dots */}
              <Box className="flex justify-center mt-4 space-x-2">
                {Array.from({ length: getTotalPages() }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-2 h-2 rounded-full ${
                      idx === scrollIndex % getTotalPages()
                        ? 'bg-orange-300'
                        : 'bg-gray-400'
                    } cursor-pointer`}
                    onClick={() => handleDotClick(idx)}
                  ></span>
                ))}
              </Box>
            </>
          )}
        </Box>
      )}

      {/* Fullscreen Modal */}
      {isFullScreen && selectedImage && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/90 z-[1000] flex justify-center items-center">
          <img
            src={selectedImage?.src}
            alt={selectedImage?.alt}
            className="max-w-full max-h-full object-contain"
          />
          <button
            onClick={handleCloseFullscreen}
            className="absolute top-4 right-4 text-white text-2xl p-2 rounded-full bg-white/30 hover:bg-white/50"
          >
            <MdClose />
          </button>
        </div>
      )}
    </>
  );
};

export default ImageContent;
