import React from 'react';
import { Box } from '@mui/material';

const SliderSkeleton = ({colors}) => {
  return (
    <Box className="w-full flex flex-col justify-center items-center mt-2">
      {/* Skeleton for Slider Display */}
      <Box
        className="flex justify-center items-center gap-4 w-full overflow-x-auto scroll-smooth scrollbar-hide snap-x snap-mandatory p-2"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {Array.from({ length: 3 }).map((_, idx) => (
          <Box
            key={idx}
            className="snap-start shrink-0 w-[100%] sm:w-[48%] lg:w-[30%] rounded-xl overflow-hidden cursor-pointer border animate-pulse"
          >
            <Box
              className="w-full h-[280px] object-cover animate-pulse"
              style={{ borderRadius: '8px', background: colors.primary[100] }}
            ></Box>
          </Box>
        ))}
      </Box>

      {/* Skeleton for Pagination Dots */}
      <Box className="flex justify-center mt-4 space-x-2">
        {Array.from({ length: 3 }).map((_, idx) => (
          <span
            key={idx}
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: colors.primary[100] }}
          ></span>
        ))}
      </Box>
    </Box>
  );
};

export default SliderSkeleton;
