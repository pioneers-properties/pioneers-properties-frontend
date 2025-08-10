import React from 'react';
import { Box } from '@mui/material';


const FeaturedItemTools = ({
    previewTool,
    favoriteTool,
    addToCompareTool,
}) => {
  return (
        <Box className="featured-item-tools flex flex-row justify-around items-center w-full text-white text-xs z-5">
            {previewTool}
            {favoriteTool}
            {addToCompareTool}
        </Box>
  )
}

export default FeaturedItemTools
