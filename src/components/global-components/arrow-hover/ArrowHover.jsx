import React from 'react'
import { RiArrowRightSFill } from "react-icons/ri";
import { BiSolidRightArrowAlt } from "react-icons/bi";
import { Box } from '@mui/material';
import { Context } from '../../../context/Context';


const ArrowHover = () => {
    // Context for language direction
    const { isLTR } = React.useContext(Context);
  return (
    <Box className='flex flex-row'>
        <span className='ArrowForward'>
            <RiArrowRightSFill 
                style={{
                    transform: isLTR ? "rotate(0deg)" : "rotate(180deg)" // Adjust rotation based on language
                }} 
                fontSize="18" 
            />
        </span>
        <span className='ArrowRight hidden'>
            <BiSolidRightArrowAlt 
                style={{
                    transform: isLTR ? "rotate(0deg)" : "rotate(180deg)" // Adjust rotation based on language
                }} 
                fontSize="23" 
            />
        </span>
    </Box>
  )
}

export default ArrowHover