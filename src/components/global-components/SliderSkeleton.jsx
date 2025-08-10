import React, { useContext } from 'react';
import { Box } from '@mui/material';
import { Context } from '../../context/Context';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const SliderSkeleton = ({settings}) => {
    const { colors } = useContext(Context);
  return (
    <Slider {...settings} className="loading-skeleton">
        {Array.from({ length: 4 }).map((_, index) => (
            <Box key={index}>
            <Box className="flex justify-center items-center flex-col m-2">
                <Box 
                className="animate-pulse skeleton-image" 
                style={{
                    background: colors.primary[100],
                }}
                />
                <Box 
                className="animate-pulse skeleton-text" 
                style={{
                    background: colors.primary[100],
                }}
                />
            </Box>
            </Box>
        ))}
    </Slider>
  )
}

export default SliderSkeleton
