import React, { useContext } from 'react';
import { Box } from '@mui/material';
import { Context } from '../../../context/Context';
import SliderSkeleton from '../SliderSkeleton';

// RelatedItemsSkeleton Component
const RelatedItemsSkeleton = ({ settings }) => {
    const { colors } = useContext(Context);
    return (
      <Box>
          <Box className="flex justify-center items-center">
              <div 
                className="animate-pulse skeleton-text mb-2 p-3"
                style={{
                    background: colors.primary[100],
                }} />
          </Box>
          <SliderSkeleton settings={settings} />
      </Box>
    );
  }
export default RelatedItemsSkeleton;
