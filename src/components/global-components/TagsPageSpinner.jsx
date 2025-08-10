import { Box } from '@mui/material';
import { Context } from '../../context/Context';
import { useContext } from 'react';

export default function ItemSpinner() {

    // App Context
    const { colors } = useContext(Context);
    
    return (
        <div className="content-list mt-3 w-full">
            <Box className="content-item mt-2 w-full flex flex-col justify-start items-center">   
                <Box 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="skeleton animate-pulse skeleton-text section__item-title skeleton-text flex justify-center items-center p-1 mt-2">
                </Box>
                <Box 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="skeleton animate-pulse skeleton-video mt-2 flex justify-center items-center"></Box>
                <Box className="w-full flex flex-col justify-center items-center">
                        <Box 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-desc section__item__description">
                            
                        </Box>

                        <span 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-link btn m-2"></span>
                        <Box className="relative w-full flex flex-row justify-evenly items-center">
                            <span 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></span>
                            <p 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></p>
                        </Box>
                </Box>
            </Box>
            <Box className="content-item mt-2 w-full flex flex-col justify-start items-center">   
                <Box className="skeleton skeleton-text section__item-title skeleton-text flex justify-center items-center p-1 mt-2">
                </Box>
                <Box 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="skeleton animate-pulse skeleton-video mt-2 flex justify-center items-center"></Box>
                <Box className="w-full flex flex-col justify-center items-center">
                        <Box 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-desc section__item__description">
                            
                        </Box>

                        <span 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-link btn m-2"></span>
                        <Box className="relative w-full flex flex-row justify-evenly items-center">
                            <span 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></span>
                            <p 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></p>
                        </Box>
                </Box>
            </Box>
            <Box className="content-item mt-2 w-full flex flex-col justify-start items-center">   
                <Box 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="skeleton animate-pulse skeleton-text section__item-title skeleton-text flex justify-center items-center p-1 mt-2">
                </Box>
                <Box 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="skeleton animate-pulse skeleton-video mt-2 flex justify-center items-center"></Box>
                <Box className="w-full flex flex-col justify-center items-center">
                        <Box 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-desc section__item__description">
                            
                        </Box>

                        <span 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-link btn m-2"></span>
                        <Box className="relative w-full flex flex-row justify-evenly items-center">
                            <span 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></span>
                            <p 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></p>
                        </Box>
                </Box>
            </Box>
            <Box className="content-item mt-2 w-full flex flex-col justify-start items-center">   
                <Box 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="skeleton animate-pulse skeleton-text section__item-title skeleton-text flex justify-center items-center p-1 mt-2">
                </Box>
                <Box 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="skeleton animate-pulse skeleton-video mt-2 flex justify-center items-center"></Box>
                <Box className="w-full flex flex-col justify-center items-center">
                        <Box 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-desc section__item__description">
                            
                        </Box>

                        <span 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-link btn m-2"></span>
                        <Box className="relative w-full flex flex-row justify-evenly items-center">
                            <span 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></span>
                            <p 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></p>
                        </Box>
                </Box>
            </Box>
            <Box className="content-item mt-2 w-full flex flex-col justify-start items-center">   
                <Box 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="skeleton animate-pulse skeleton-text section__item-title skeleton-text flex justify-center items-center p-1 mt-2">
                </Box>
                <Box 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="skeleton animate-pulse skeleton-video mt-2 flex justify-center items-center"></Box>
                <Box className="w-full flex flex-col justify-center items-center">
                        <Box 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-desc section__item__description">
                            
                        </Box>

                        <span 
                            style={{
                                background: colors.primary[100],
                            }}
                            className="skeleton animate-pulse skeleton-link btn m-2"></span>
                        <Box className="relative w-full flex flex-row justify-evenly items-center">
                            <span 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></span>
                            <p 
                                style={{
                                    background: colors.primary[100],
                                }}
                                className="skeleton animate-pulse skeleton-item"></p>
                        </Box>
                </Box>
            </Box>
        </div>
    );
  }