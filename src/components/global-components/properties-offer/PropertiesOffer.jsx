import React, { useContext, useEffect, useState, useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import './PropertiesOffer.css';
import { Box } from '@mui/material';
import { RiArrowRightSFill } from "react-icons/ri";
import { BiSolidRightArrowAlt } from "react-icons/bi";
import { Link } from 'react-router-dom';
import { t } from 'i18next';
import { Context } from '../../../context/Context';
import { MdClose } from 'react-icons/md'; // Import close icon
import { useTheme } from "@mui/material";
import { tokens } from "../../../theme";
import { GiSevenPointedStar } from "react-icons/gi";
import ArrowHover from "../arrow-hover/ArrowHover";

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

const PropertiesOffer = () => {
    const { isLTR, propertyTypeKeyMap } = useContext(Context);
    const [showComponent, setShowComponent] = useState(false);
    const [loading, setLoading] = useState(true);
    const [latestShows, setLatestShows] = useState(null);
    
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const { properties } = useSelector((state) => state.property);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const closedTime = localStorage.getItem('propertiesClosedTime');
        const currentTime = Date.now();

        if (!closedTime || currentTime - closedTime > 3600000) {
            const timer = setTimeout(() => setShowComponent(true), 5000);
            return () => clearTimeout(timer);
        }
    }, []);

    const translatedCurrentItems = useMemo(() => {
        const source =  properties ?? [];
        return source.map((item) => ({
            _id: item._id || item.id || item.property_id || null, // Added fallback for id and property_id
            name: item.name,
            developerName: item.developerName,
            description: item.description,
            itemType: item.itemType,
            price: item.price || "N/A", // Added fallback for price
            image: item.image,
            hasShow: item.hasShow,
            isFeatured: item.isFeatured,
            isOffPlan: item.isOffPlan,
            status: item.status,
            beds: item.beds,
            baths: item.baths,
            cars: item.cars,
            area: item.area, // Added area
            bathrooms: item.bathrooms, // Added bathrooms
            bedrooms: item.bedrooms, // Added bedrooms
            createdAt: item.createdAt,
        }));
    }, [properties]);
    

    useEffect(() => {
        if (translatedCurrentItems?.length) {
            const hasShowProperties = translatedCurrentItems.filter(
                (property) => property.hasShow && property.isFeatured
            );
            if (hasShowProperties.length) {
                setLatestShows(
                    hasShowProperties.reduce((prev, current) =>
                        new Date(prev.createdAt) > new Date(current.createdAt) ? prev : current
                    )
                );
            }
        }
    }, [translatedCurrentItems]);

    const handleClose = useCallback(() => {
        setShowComponent(false);
        localStorage.setItem('propertiesClosedTime', Date.now());
    }, []);

    if (!showComponent) return null;

    if (loading || !latestShows) {
        return <SkeletonComponent colors={colors} handleClose={handleClose} />;
    }

    const numericPrice = priceParser(latestShows?.price);

    return (
        <div
            className="properties-show-container w-full flex flex-col justify-center items-center"
            onClick={handleClose}
        >
            <span onClick={handleClose} className="close-button text-black">
                <MdClose />
            </span>
            <section
                aria-label="Featured Property of the Day"
                className="properties-show w-full flex flex-col justify-center items-center mb-12"
            >
                <h2 className="text-2xl font-extrabold text-customColor mb-6 text-center">
                    {t('homeContainer.dayOffer')}
                </h2>
                <article
                    tabIndex={0}
                    className="flex flex-col w-full max-w-2xl md:flex-row border rounded-xl shadow-lg overflow-hidden focus:outline-none focus-visible:ring-4"
                >
                    {latestShows?.image && (
                        <img
                            className="object-cover w-full h-48 md:h-auto md:w-1/2 transition-transform duration-300 hover:scale-105"
                            src={latestShows.image.filePath}
                            alt={latestShows.image.fileName}
                        />
                    )}
                    <div
                        className="p-3 w-full flex flex-col justify-center"
                        style={{ background: colors.grey[900], direction: isLTR ? 'ltr' : 'rtl' }}
                    >
                        <h3 className="text-lg text-center font-extrabold text-customColor mb-3">
                            {latestShows?.name}
                        </h3>
                        <p className="item-font text-customColor mb-4 text-center">
                            <span className="font-semibold">{latestShows?.area}</span> •{' '}
                            {t(
                                `propertyTypes.${
                                    propertyTypeKeyMap[latestShows?.itemType] ||
                                    latestShows?.itemType ||
                                    'unknown'
                                }`
                            )}
                        </p>
                        <Box
                            className="item-font flex flex-row justify-around items-center"
                            style={{ direction: isLTR ? 'ltr' : 'rtl' }}
                        >
                            <p className="font-semibold mb-6">{t('homeContainer.priceLabel')}</p>
                            <p className="text-customColor font-semibold mb-6">
                                {formatPrice(numericPrice)}
                            </p>
                        </Box>
                        <div className="flex flex-row items-center justify-around w-full">
                            <span
                                className="item-atach flex flex-row items-center justify-center px-1 py-1 rounded-full font-semibold uppercase tracking-wide text-customColor select-none"
                                style={{ background: colors.grey[500], direction: isLTR ? 'ltr' : 'rtl' }}
                            >
                                <span>{t('homeContainer.featuredToday')}</span>
                                <GiSevenPointedStar className="material-icons text-customColor mr-1" />
                            </span>
                            <time
                                dateTime={latestShows?.createdAt}
                                className="item-atach flex flex-row items-center justify-around font-medium select-none w-1/2"
                            >
                                <span>{t('homeContainer.addedOn')}</span>{' '}
                                {new Date(latestShows?.createdAt).toLocaleDateString()}
                            </time>
                        </div>
                        <Box className="flex flex-row items-center justify-around mt-3">
                            <Link
                                to={`/property/${latestShows?._id}`}
                                className="item-font read-more new-show"
                            >
                                <span>{t('homeContainer.showProperty')}</span>
                                <ArrowHover />
                            </Link>
                            <Link
                                to="/properties-offers"
                                className="item-font read-more new-show flex flex-row items-center"
                            >
                                <span>{t('homeContainer.seeAllOffers')}</span>
                                <ArrowHover />
                            </Link>
                        </Box>
                    </div>
                </article>
            </section>
        </div>
    );
};

export default PropertiesOffer;

const SkeletonComponent = ({ handleClose }) => (
    <div className="properties-show-container w-full mx-auto p-4 flex flex-col justify-center items-center">
        <span onClick={handleClose} className="close-button text-black">
            <MdClose />
        </span>
        <div className="flex flex-col md:flex-row border rounded-xl shadow-lg overflow-hidden w-full">
            <div className="bg-gray-300 w-full md:w-1/2 h-48 md:h-auto animate-pulse"></div>
            <div className="p-8 flex flex-col justify-center md:w-1/2 space-y-4">
                <div className="h-8 bg-gray-300 rounded w-3/4 animate-pulse"></div>
                <div className="h-6 bg-gray-300 rounded w-1/2 animate-pulse"></div>
                <div className="h-6 bg-gray-300 rounded w-1/3 animate-pulse"></div>
                <div className="flex space-x-4">
                    <div className="h-6 bg-gray-300 rounded w-24 animate-pulse"></div>
                    <div className="h-6 bg-gray-300 rounded w-32 animate-pulse"></div>
                </div>
                <div className="h-12 bg-gray-300 rounded w-32 mt-4 animate-pulse"></div>
            </div>
        </div>
    </div>
);

