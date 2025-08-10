import React, { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import "./PropertyOpionContent.css";
import { useContext } from 'react';
import { Context } from '../../../context/Context';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';



const PropertyOpionContent = ({
  image,
  area, 
  itemType,
  item,
}) => {
  // App Context
  const { t, propertyTypeKeyMap, shortenText } = useContext(Context);

    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);
  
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
      className="property-option-content mt-2 w-full h-full flex flex-col items-center justify-center">
    <Box className="residential-image-item relative group">
      <Link to={`/property/${item?._id}`} className="block">
        <Box className="absolute w-full h-full transition duration-300 bg-black/40 group-hover:bg-transparent"></Box>
        {image ? (
          <img
            className="rounded-t-md cursor-pointer"
            src={image.filePath}
            alt={image.fileName}
            style={{
              width: 400,
              height: 300,
            }}
          />
        ) : null}
      </Link>
      <Box className="absolute w-full h-full inset-0 flex flex-row items-center justify-around pointer-events-none">
        {
          itemType &&
          <span className="text-white text-lg font-semibold property-type bg-black/60 px-2 py-1 rounded mb-1">{t(`propertyTypes.${propertyTypeKeyMap[itemType] || itemType}`)}</span>
        }
        {
          area &&
            <span className="text-white text-lg font-semibold property-type bg-black/60 px-2 py-1 rounded">{shortenText(area, 10)}</span>
        }
      </Box>
    </Box>
    </motion.div>
  );
};

export default PropertyOpionContent