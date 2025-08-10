import React, { useEffect, useRef, useState, useContext, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import {Box, useTheme} from '@mui/material';
import {NavLink} from "react-router-dom";
import { useTranslation } from "react-i18next";
import { tokens } from "../../../theme";
import { Context } from '../../../context/Context';
import ImageModel from '../ImageModel';
import DOMPurify from "dompurify";
import { MdOutlineDateRange } from "react-icons/md";
import { FaRegComment } from "react-icons/fa6";


export const ItemCard = ( { 
    name,   
    image, 
    videoUrl,
    category,
    description,
    shortenText,
    detailsLink,
    createdAt,
    comments,
} )=>{
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);
	// Translation
	const { t, i18n } = useTranslation();
    // App Context
    const { btnState, btnHandling } = useContext(Context);
    // State for zoomed image
    const [zoomedImage, setZoomedImage] = useState(null);
    // Memoize the function to handle image click
    const handleImageClick = useCallback((image) => {
        setZoomedImage(image);
    }, []);

    // Memoize the function to close zoomed image
    const closeZoomedImage = useCallback(() => {
        setZoomedImage(null);
    }, []);


    // Memoize the function to format the date to Arabic
    const formatDateToArabic = useCallback((dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("ar-EG", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    }, []);

    // Memoize the function to format the date to English
    const formatDateToEnglish = useCallback((dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    }, []);

    // Memoize the function to format the date to German
    const formatDateToGerman = useCallback((dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("de-DE", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    }, []);

    // Memoize the function to format the date to French
    const formatDateToFrench = useCallback((dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("fr-FR", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    }, []);

    // Memoize the function to format the date to Chinese
    const formatDateToChinese = useCallback((dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("zh-CN", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    }, []);

    // Memoize the function to format the date based on the website's language
    const formatDateBasedOnLanguage = useCallback(
        (dateString, language) => {
            switch (language) {
                case "ar":
                    return formatDateToArabic(dateString);
                case "de":
                    return formatDateToGerman(dateString);
                case "fr":
                    return formatDateToFrench(dateString);
                case "zh":
                    return formatDateToChinese(dateString);
                default:
                    return formatDateToEnglish(dateString);
            }
        },
        [formatDateToArabic, formatDateToEnglish, formatDateToGerman, formatDateToFrench, formatDateToChinese]
    );



    // Memoize the formatted date to avoid recalculating it on every render
    const formattedDate = useMemo(() => {
        return formatDateBasedOnLanguage(createdAt);
    }, [createdAt, formatDateBasedOnLanguage]);

    // Intersection Observer to detect when the card is in view
    useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
        if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect(); // Stop observing once the card is visible
        }
        },
        { threshold: 0.1 } // Trigger when 10% of the card is visible
    );

    if (cardRef.current) {
        observer.observe(cardRef.current);
    }

    return () => {
        if (cardRef.current) {
        observer.unobserve(cardRef.current);
        }
    };
    }, []);
    
    return (
            <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 40 }} // Increased y value for slower movement
            animate={isVisible ? { opacity: 1, y: 0 } : {}} // Animate when visible
            transition={{ duration: 0.8 }} // Increased duration for slower animation 
            className='section__item item-card slide-up flex flex-col justify-between items-center mb-2 w-full'>
                <Box className="w-full section__item-image flex justify-center items-center">
                    {image ? (
                        <span className='item-image'>
                            <img
                                className="cursor-pointer transition-transform duration-300 hover:scale-105"
                                src={image.filePath}
                                alt={image.fileName}
                                onClick={() => handleImageClick(image.filePath)}
                                width="800"
                                loading="lazy"
                            />
                                {zoomedImage && (
                                <ImageModel zoomedImage={zoomedImage} closeZoomedImage={closeZoomedImage} />
                            )}
                        </span>
                        ) 
                        :
                        null
                    }
                    {videoUrl ? (
                        <span className='item-video'>
                            <iframe
                                title='video'
                                src={videoUrl}
                                style={{ width: '100%', height: '100%', border: 0, borderRadius: '5px' }}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </span>
                        ) 
                        :
                        null
                    }
                </Box>
                {
                    name ?
                    <h1 className="mt-6 text-lg md:text-xl font-normal">
                        {shortenText(name, 16)}
                    </h1>
                    :
                    null
                }
                {
                    category ?
                    <Box 
                        className="category-content mt-3 w-full flex flex-row justify-between items-center"
                        style={{
                            color: colors.grey[500],
                            direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
                        }}>
                        <p className="found">{t("blog.category")}</p>
                        <p 
                            style={{
                                borderBottom: `1px dashed ${colors.grey[500]}`,
                            }}
                        className="category">{category}</p>
                    </Box>
                    :
                    null
                }
                <Box className="p-3 section__item__description w-full"
                    style={{
                        borderBottom: `1px solid ${colors.grey[500]}`,
                        direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
                    }}>
                    {description && (
                        <div className='mt-3 text-xs md:text-sm leading-relaxed max-w-3xl'
                            dangerouslySetInnerHTML={{
                                __html: DOMPurify.sanitize(shortenText(description, 200) ),
                            }}
                        />
                    )}
                </Box>
                <div className="flex items-center justify-around text-xs space-x-6 mt-2 w-full">
                    {
                        formattedDate ?
                        <div className="flex items-center space-x-2">
                            <MdOutlineDateRange />
                            <span>
                                {shortenText(formattedDate, 10)}
                            </span>
                        </div>
                        : null
                    }
                    {
                        comments ?
                        <div className="flex items-center space-x-2">
                            <FaRegComment />
                            <span>
                            {comments ? comments.length : 0}
                            </span>
                        </div>
                        : null
                    }
                    {
                        detailsLink ?
                        <NavLink to={detailsLink}
                            underline="none"
                            className={btnState === "thertlyActive" ? "btnX" : "btnX"}
                            onClick={() =>btnHandling("thertlyActive")}
                            >{t("readMore")}
                        </NavLink>
                        : null
                    }
                </div>
            </motion.div>
    )
}