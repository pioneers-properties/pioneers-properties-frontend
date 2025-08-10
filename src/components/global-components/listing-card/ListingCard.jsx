import React, { useEffect, useRef, useState } from 'react';
import { Box, Tooltip } from '@mui/material';
import { useTheme } from "@mui/material";
import { tokens } from "../../../theme";
import { useTranslation } from 'react-i18next';
import './ListingCard.css';
import FeaturedListingsContacts from '../../main-components/featured-items-contacts/FeaturedItemsContacts';
import DOMPurify from "dompurify";
import { Context } from '../../../context/Context';
import FeaturedItemTools from '../../main-components/featured-item-tools/FeaturedItemTools';
import { CiHeart, CiCirclePlus, CiCircleMinus } from "react-icons/ci";
import { motion } from 'framer-motion';
import GetDetails from '../../main-components/preview-modal/GetDetails';

const priceParser = (value) => {
    if (value == null) return 0;
    if (typeof value === 'number') return value;

    let numericValue = String(value).toLowerCase().trim();
    if (!numericValue) return 0;

    numericValue = numericValue.replace(',', '.');

    let multiplier = 1;
    if (numericValue.endsWith('m')) {
        multiplier = 1000000;
        numericValue = numericValue.slice(0, -1);
    } else if (numericValue.endsWith('k')) {
        multiplier = 1000;
        numericValue = numericValue.slice(0, -1);
    } else if (numericValue.includes('million')) {
        multiplier = 1000000;
        numericValue = numericValue.replace(/million/g, '').trim();
    } else if (numericValue.includes('thousand') || numericValue.includes('thauosand')) {
        multiplier = 1000;
        numericValue = numericValue.replace(/thousand|thauosand/g, '').trim();
    }

    numericValue = numericValue.replace(/[^0-9.]/g, '');
    const parsed = parseFloat(numericValue);
    return isNaN(parsed) ? 0 : parsed * multiplier;
};

const formatPrice = (value) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'AED',
        notation: 'compact',
        compactDisplay: 'short',
        maximumFractionDigits: 1,
    }).format(value);
};

export const ListingCard = ({
    id,
    name,
    description,
    units,
    image,
    price,
    hasShow,
    isFeatured,
    isOffPlan,
    status,
    beds,
    baths,
    cars,
    area, // Added area
    bathrooms, // Added bathrooms
    bedrooms, // Added bedrooms
    itemSlideImages,
    item,
    itemPath,
    user,
    addItemToFavorites,
    addItemToCompares,
    userItemFavorites,
    userItemCompares,
    removeItemFromCompares,
    removeItemFromFavorites,
}) => {
    const { statusKeyMap, shortenText } = React.useContext(Context);
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);
    const { t, isLTR } = useTranslation();
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);

    const numericPrice = priceParser(price);
    const normalizedStatus = status?.trim().toLowerCase();
    const statusKey = statusKeyMap[normalizedStatus] || normalizedStatus || "unknown";
    const statusLabel = t(`statusTypes.${statusKey}`);

    const tagsRight = [];
    if (isFeatured) tagsRight.push({ label: t("homeContainer.featured"), color: "var(--color-primary)" });
    if (status && statusLabel) tagsRight.push({ label: statusLabel, color: colors.grey[300] });
    if (isOffPlan) tagsRight.push({ label: t("homeContainer.offPlan"), color: colors.grey[300] });
    if (hasShow) tagsRight.push({ label: t("homeContainer.specialOffer"), color: colors.grey[300] });

    const itemId = item?.id || item?._id || id || item?.property_id || null; // Added fallback for property_id

    const itemInfo = {
        id: itemId, // Ensure id is included
        name,
        description,
        units,
        image,
        price,
        hasShow,
        isFeatured,
        isOffPlan,
        status,
        beds,
        baths,
        cars,
        area, // Added area
        bathrooms, // Added bathrooms
        bedrooms, // Added bedrooms
        itemSlideImages,
        user: item?.user || user || { email: '', phone: '' },
        source: item?.source ?? (item?.property_id ? 'reelly' : 'local'), // Corrected source logic
    };

    const isFavorite = userItemFavorites?.some(fav => (fav.id || fav._id) === itemId);
    const isCompared = userItemCompares?.some(cmp => (cmp.id || cmp._id) === itemId);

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
            style={{ direction: !isLTR ? "rtl" : "ltr", border: `1px solid ${colors.grey[500]}`}}
            ref={cardRef}
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="rounded-md slide-up mt-2 w-full h-full"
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
                <Box className="absolute z-5 bottom-3 flex items-center justify-around w-full">
                    <FeaturedItemTools
                        favoriteTool={
                            <Tooltip title={t("homeContainer.favorite")} arrow placement="top">
                                <button
                                    aria-label="Favorite"
                                    className="favorite"
                                    style={{ color: isFavorite ? "red" : "white" }}
                                    onClick={() =>
                                        isFavorite
                                            ? removeItemFromFavorites(itemId)
                                            : addItemToFavorites(item)
                                    }
                                >
                                    <CiHeart />
                                </button>
                            </Tooltip>
                        }
                        addToCompareTool={
                            <Tooltip title={t("homeContainer.addToCompare")} arrow placement="top">
                                <button aria-label="Compare" className="item-tool compare">
                                    {isCompared ? (
                                        <span onClick={() => removeItemFromCompares(itemId)}>
                                            <CiCircleMinus />
                                        </span>
                                    ) : (
                                        <span onClick={() => addItemToCompares(item)}>
                                            <CiCirclePlus />
                                        </span>
                                    )}
                                </button>
                            </Tooltip>
                        }
                    />
                </Box>
            </Box>
            <Box className="flex flex-col items-center justify-center px-1 pt-1 pb-1">
                {name && <h5 className="text-lg font-bold mb-1 text-center">{name}</h5>}
                {price > 0 && (
                    <p className="price font-semibold mb-1">
                        {t("homeContainer.priceLabel")}{" "}
                        <span>{formatPrice(numericPrice)}</span>
                        {hasShow && (
                            <span className="font-normal">/{t("homeContainer.specialOffer")}</span>
                        )}
                    </p>
                )}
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
