import React, { useContext } from 'react';
import bottomItems from "./bottomItems.js";
import ActiveLink from '../active-link/ActiveLink.jsx';
import { Context } from "../../../context/Context.js";
import '../../global-components/active-link/ActiveLink.css';
import { Box } from '@mui/material';

const MediaLinks = () => {
  const { activeNav, setActiveNav } = useContext(Context);
  
  return (
    <Box className="w-80 flex flex-row justify-center items-center mt-3">
      {bottomItems.map((item, index) => (
        <span className='mx-2' key={index}> {/* Removed item attribute */}
          <ActiveLink
            clickHandling={() => setActiveNav(item.href)}
            classN={activeNav === item.href ? 'active global-Link' : 'global-Link'}
            href={item.href}
            target={item.target}
            obj={item.icon} 
          />
        </span>
      ))}
    </Box>
  );
}

export default MediaLinks;
