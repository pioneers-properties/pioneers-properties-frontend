import React from 'react';
import './main.css';
import { Box } from "@mui/material";
import { HeroImageContainer } from "./HeroImageContainer";
import CTA from './CTA';


function Main() {
    return (
      <main className="w-full flex justify-between items-center flex-row">
        <Box
            className="intro slide-up h-full w-full flex justify-between items-center">
              <HeroImageContainer /> 
              <CTA />
          </Box>
      </main> 
            )
        }
export default Main;