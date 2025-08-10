import React from 'react'
import { useTheme, Box } from "@mui/material";
import { tokens } from "../../theme";
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';



export const MainCardItemSpinner = () => {
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box className="w-full flex flex-col justify-center items-center">
      <Box 
          className="items-states w-full flex flex-row justify-around"
          >
          <span 
            style={{
              background: colors.primary[100],
            }}
            className="animate-pulse skeleton-item"></span>
          <Box className="count-content flex flex-row items-center justify-evenly">
            <span 
              style={{
                background: colors.grey[200],
                backgroundSize: "200% 100%",
              }}
              className="animate-pulse skeleton-num"></span>
            <span 
              style={{
                background: colors.primary[100],
              }}
              className="animate-pulse skeleton-num"></span>
        </Box>
      </Box>
      <Row className="w-full flex justify-center items-center mt-3">
        {Array.from({ length: 4 }).map((_, index) => (
        <Col 
          key={index} 
          xs={12} sm={12} md={6} lg={6}>
              <article className='section__item item-card flex flex-col justify-between items-center mt-3'>
                  <span 
                    style={{
                      background: colors.primary[100],
                    }}
                    className="animate-pulse skeleton-image">
  
                  </span>
                  <span 
                    style={{
                      background: colors.primary[100],
                    }}
                    className="animate-pulse skeleton-text mt-3">
                    
                  </span>
          
                  <Box className="mt-2 w-full flex flex-col justify-center items-center">
                      <span 
                        style={{
                          background: colors.primary[100],
                        }}
                        className="animate-pulse skeleton-item">
                          
                      </span>
                          <Box 
                              className="category-content mt-3 w-full flex flex-row justify-between items-center"
                              >
                              <span 
                                style={{
                                  background: colors.primary[100],
                                }}
                                className="animate-pulse skeleton-item"></span>
                              <span 
                                style={{
                                  background: colors.primary[100],
                                }}
                                className="animate-pulse skeleton-item"></span>
                          </Box>
                  </Box>
              </article>
        </Col>  
        ))}
      </Row>
    </Box>
  );
}