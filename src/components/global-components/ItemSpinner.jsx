import React, { useContext } from "react";

// import {Link} from "react-router-dom";
// import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import { useTranslation } from "react-i18next";
import RelatedItemsSkeleton from "./related-items-skeleton/RelatedItemsSkeleton";
import useSliderSettings from './useSliderSettings';
import { Context } from "../../context/Context";
import { Box } from "@mui/material";
import SliderSkeleton from "./related-items-skeleton/SliderSkeleton";



export default function ItemSpinner({relatedItems}) {
    const { i18n } = useTranslation(); // Initialize translation function
    const settings = useSliderSettings(relatedItems || []);
    const { colors } = useContext(Context);
    return (
        <Box className="w-full flex flex-col justify-center items-center"
            style={{
                direction: i18n.language === 'en' ? 'ltr' : 'rtl',
            }}
        >   
           {/* <Box className="flex justify-start items-center w-full">
                <Link
                    to={itemPath}
                    underline="none"
                    className="btn m-2"
                >
            {i18n.language === 'en' ?  <IoMdArrowBack className="cursor-pointer" /> 
            : <IoMdArrowForward className="cursor-pointer" />}
            </Link>
            </Box> */}
            <Box className="flex justify-start items-center flex-wrap gap-4 w-full overflow-x-auto scroll-smooth scrollbar-hide snap-x snap-mandatory mt-3 p-4">
                {Array.from({ length: 3 }).map((_, idx) => (
                    <span 
                        key={idx}
                        style={{
                            background: colors.primary[100],
                        }}
                        className="animate-pulse skeleton-item"></span>
            ))}
            </Box>
            <SliderSkeleton colors={colors} />
            <Box className="w-full flex flex-col justify-center items-center">
                    <span 
                        style={{
                            background: colors.primary[100],
                        }}
                        className="animate-pulse animate-pulse-desc section__item__description">
                        
                    </span>

                    <span 
                        style={{
                            background: colors.primary[100],
                        }}
                        className="animate-pulse animate-pulse-link m-2"></span>
                    <Box className="relative w-full flex flex-row justify-evenly items-center">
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

                    <Box className="w-full p-4 mt-2 flex flex-row justify-between items-center">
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
                    <Box className="w-full p-4 mt-2 flex flex-row justify-between items-center">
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
                    <Box className='tags w-full'>
                        {/* animate-pulse for the title or placeholder */}
                        <span 
                            style={{
                                background: colors.primary[100],
                            }}
                            className='animate-pulse skeleton-item tags-title p-1 flex justify-center items-center'></span>
                        
                        {/* animate-pulse for tags */}
                        <div className='flex flex-wrap w-full'>
                            {Array.from({ length: 5 }).map((_, index) => (
                                <span 
                                    key={index} 
                                    style={{
                                        background: colors.primary[100],
                                    }}
                                    className="animate-pulse skeleton-item m-1"
                                ></span>
                            ))}
                        </div>
                    </Box>
            </Box>
            <Box className="itemSlider mb-2 mt-2">
                <RelatedItemsSkeleton settings={settings} />
            </Box>
        </Box>
    );
  }