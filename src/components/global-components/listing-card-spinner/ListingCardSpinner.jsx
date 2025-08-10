import React, { useContext } from 'react'
import { Box } from '@mui/material';
import { Context } from '../../../context/Context';

export const ListingCardSpinner = () => {
// App Context 
const { colors } = useContext(Context);
    return (
        <Box className="shadow rounded-md border">
            <Box className="flex flex-col items-center w-full">
                <span 
                    style={{
                    background: colors.primary[100],
                    height: "120px",
                    }}
                    className="animate-pulse w-full rounded-t-md">
                </span>
                <Box className="absolute z-5 bottom-3 flex items-center justify-around">
                    <Box className="featured-item-tools">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <button 
                                key={index}
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="animate-pulse skeleton-text">
                            </button>
                        ))}
                    </Box>
                </Box>
            </Box>
            <Box className="flex flex-col items-center justify-center px-2 pt-2 pb-2">
                <span 
                    style={{
                      background: colors.primary[100],
                    }}
                    className="animate-pulse skeleton-text mb-1">
                    
                  </span>
                  <span 
                    style={{
                      background: colors.primary[100],
                    }}
                    className="animate-pulse skeleton-text mb-1">
                    
                  </span>
                  <span 
                    style={{
                      background: colors.primary[100],
                    }}
                    className="animate-pulse skeleton-text">
                    
                  </span>
                <Box className="mt-2 pb-2 flex flex-row items-center justify-around w-full">
                    {Array.from({ length: 2 }).map((_, index) => (
                        <span 
                            key={index}
                            style={{
                            background: colors.primary[100],
                            }}
                            className="animate-pulse skeleton-button">
                            
                        </span>
                    ))}
                </Box>
            </Box>
        </Box>
    );
}