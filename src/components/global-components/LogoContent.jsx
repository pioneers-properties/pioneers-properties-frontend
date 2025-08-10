import React, { useContext } from 'react';
import {Box} from '@mui/material';
import {useNavigate} from "react-router-dom"
import { ColorModeContext } from '../../theme';

const LogoContent = ({width}) => {
  const { logo } = useContext(ColorModeContext);
  const navigate = useNavigate();
	const goHome = () => {
		navigate("/");
	  };
  return (
        <Box style={{width: width}} className='logo cursor-pointer flex justify-center items-center' onClick={goHome}>
            <img 
              src={logo} 
              alt="logo" 
            />
        </Box>
  )
}

export default LogoContent