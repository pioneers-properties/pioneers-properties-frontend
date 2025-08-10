import React, { useContext } from 'react';
import ActiveLink from '../active-link/ActiveLink.jsx';
import { Context } from "../../../context/Context.js";
import { Box } from '@mui/material';

const UsefullLinks = () => {
  const { activeNav, setActiveNav, mainLinks } = useContext(Context);

  return (
    <Box className="flex flex-col w-1/2">
      {mainLinks.map((item, index) => (
        <Box key={index} className="flex flex-col justify-center items-center mt-2"> {/* Added item prop and key */}
          <ActiveLink
            clickHandling={() => setActiveNav(item.href)}
            classN={activeNav === item.href ? 'active global-Link' : 'global-Link'}
            href={item.href}
            obj={item.title} 
          />
        </Box>
      ))}
    </Box>
  );
}

export default UsefullLinks;