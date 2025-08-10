import React, { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import FeaturedListingsContacts from '../../main-components/featured-items-contacts/FeaturedItemsContacts';
import DOMPurify from "dompurify";
import { Context } from '../../../context/Context';
import { motion } from 'framer-motion';
import GetDetails from '../../main-components/preview-modal/GetDetails';


export const DeveloperCard = ({
    id,
    developerName,
    description,
    image,
    item,
    itemPath,
}) => {
    const { shortenText } = React.useContext(Context);
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);
    const { t, isLTR } = useTranslation();

    const itemId = item?.id || item?._id || id || null; // Added fallback for property_id

    const itemInfo = {
        id: itemId, // Ensure id is included
        developerName,
        description,
    };


    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) observer.unobserve(cardRef.current);
        };
    }, []);

    // console.log(item);

    return (
        <motion.div
            style={{ direction: !isLTR ? "rtl" : "ltr" }}
            ref={cardRef}
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="rounded-md slide-up border border-gray-100 mt-2 w-full h-full"
        >
            <Box className="relative w-full h-full">
                <Box className="overlay-listing-container"></Box>
                  {image?.filePath ? (
                    <img
                    className="w-full rounded-t-md"
                    src={image.filePath}
                    alt={image.fileName || "property image"}
                    width="600"
                    height="400"
                    loading="lazy"
                    />
                    ) : (
                        <img
                        className="w-full rounded-t-md"
                        src={typeof image === "string" ? image : "/fallback.jpg"}
                        alt={typeof image === "string" ? image : "fallback image"}
                        width="600"
                        height="400"
                        loading="lazy"
                        />
                    )}
            </Box>
            <Box className="flex flex-col items-center justify-center px-1 pt-1 pb-1">
                {developerName && <h5 className="text-lg font-bold mb-1 text-center">{developerName}</h5>}
                {description && (
                        <div
                            className="p-2"
                            style={{
                                direction: isLTR ? "rtl" : "ltr",
                            }}
                            dangerouslySetInnerHTML={{
                                __html: DOMPurify.sanitize(shortenText(description, 100)),
                            }}
                        />
                )}
                <Box className="w-full flex flex-row justify-between items-center p-2">
                    <FeaturedListingsContacts item={itemInfo} />
                    <GetDetails
                        id={itemInfo.id}
                        t={t}
                        item={itemInfo}
                        itemPath={itemPath}
                    />
                </Box>
            </Box>
        </motion.div>
    );
};
