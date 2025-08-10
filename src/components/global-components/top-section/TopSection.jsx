import React from 'react';
import { Box } from '@mui/material';
import './TopSection.css'; // Assuming you have a CSS file for styling

export const TopSection = ({
    headLine,
    descriptionLine,
    Image
}) => {
  return (
    <Box className="top-section">
        <Box className='branch-container w-full flex flex-col items-center justify-center'>
            <h2>{headLine}</h2>
            <p className='text-2xl p-3'>{descriptionLine}</p>
        </Box>
        <Box className="img-container">
            <Box className="overlay-container"></Box>
            <Box style={{
              width: "100%",
              height: "100%"
            }}>
              <img src={Image} alt={Image} />
            </Box>
        </Box>
    </Box>
  )
}
