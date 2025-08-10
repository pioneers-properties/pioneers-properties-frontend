import React, { useContext, useState } from 'react';
import { tokens } from "../../../theme";
import { Box, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import "./ItemCardDetails.css";
import {Link, useNavigate} from "react-router-dom";
// import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import RelatedItems from '../related-items/RelatedItems';
import Labels from '../../main-components/labels/Labels';
import ItemDetailsTopCard from '../item-details-top-card/ItemDetailsTopCard';
import AddressComponent from "../item-details-address-component/AddressComponent";
import DescriptionComponent from '../item-details-description/DescriptionComponent';
import LocationMapFeatures from '../LocationMapFeatures/LocationMapFeatures';
import FloorPlans from '../floor-plans/FloorPlans';
import { Features } from '../features/Features';
import KeyFeaturesVideoSection from '../KeyFeaturesVideoSection/KeyFeaturesVideoSection';
import InteractionComponent from '../interaction-component/InteractionComponent';
import ItemDetailsLinks from '../item-details-links/ItemDetailsLinks';
import DocumentPaymentPlanContent from '../DocumentPaymentPlanContent/DocumentPaymentPlanContent';
import { Context } from '../../../context/Context';
import ItemTypes from '../item-types/ItemTypes';
import UnitsContainer from '../units-container/UnitsContainer';
import PanoramicViewer from '../panoramic-viewer/PanoramicViewer';
import ItemDetailsImageContent from '../item-details-image-content/ItemDetailsImageContent';
import { useEffect } from 'react';
import AgentCard from '../agent-card/AgentCard';



const ItemCardDetails = ({ 
        item, 
        relatedItems,
        projectItem,
        developerId,
        RelatedItemPath,
        relatedItem, 
        commentItem,
        replyItem,
        editItemComment,
        deleteItemComment,
        itemTypeKeyMap,
        addItemToFavorites,
        removeItemFromFavorites,
        userItemFavorites,
        itemTypes,
        itemType,
        similarItems,
        onRate,
        rating,
        setRating,
 }) => {


    const { user } = useSelector(
        (state) => state.auth
    );
    // Theme Colors Mode
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const navigate = useNavigate();
    const [openViewer, setOpenViewer] = useState(false);

    // State to control visibility of the aside
    const [isAsideVisible, setIsAsideVisible] = useState(true);

    // App Context
    const { t, i18n, isLTR, statusKeyMap, joinState , goToRegister  } = useContext(Context); // Initialize translation function
    // push status, isOffPlan, hasShow to tagsRight
    const normalizedStatus = item?.status?.trim().toLowerCase();
    const statusKey = statusKeyMap[normalizedStatus] || normalizedStatus || "unknown";
    const statusLabel = t(`statusTypes.${statusKey}`);

    // Build tagsRight as an array of objects with label and color
    const tagsRight = [];
    if (item?.isFeatured) {
        tagsRight.push({ label: t("homeContainer.featured"), color: "var(--color-primary)" });
    }
    if (item?.status && statusLabel) {
        tagsRight.push({ label: statusLabel, color: colors.grey[600] });
    }
    if (item?.isOffPlan) {
        tagsRight.push({ label: t("homeContainer.offPlan"), color: colors.grey[600] });
    }
    if (item?.hasShow) {
        tagsRight.push({ label: t("homeContainer.specialOffer"), color: colors.grey[600] });
    }

    const handleTagNavigation = (tag) => {
        navigate(`/tags/${tag}`, { state: { itemType, itemTypeKeyMap, itemTypes } });
    };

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


          // Scroll event listener
      useEffect(() => {
        const handleScroll = () => {
          const scrollPosition = window.scrollY + window.innerHeight;
          const documentHeight = document.documentElement.scrollHeight;
    
          // Check if the user is near the bottom of the page
          if (scrollPosition >= documentHeight - 200) { // Adjust the threshold as needed
            setIsAsideVisible(false);
          } else {
            setIsAsideVisible(true);
          }
        };
    
        window.addEventListener('scroll', handleScroll);
    
        // Cleanup the event listener on component unmount
        return () => {
          window.removeEventListener('scroll', handleScroll);
        };
      }, []);

    const handleVirtualViewClick = (e) => {
        e.preventDefault(); // Prevent the default anchor behavior
        if (!joinState) {
            setOpenViewer((prev) => !prev);
        } else {
            // If joinState is true, call the goToRegister function
            goToRegister();
        }
    };


    return (
        <Box className="relative flex flex-col justify-center items-center">
            <ItemDetailsLinks item={item} relatedItems={relatedItems || []} similarItems={similarItems} colors={colors} />
            <Box 
                className="fixed top-bar-content flex justify-between items-center w-full"
                sx={{
                    backgroundColor: colors.grey[900],
                    direction: isLTR ? 'ltr' : 'rtl', 
                }}
            >
                {/* <Link
                    to={`/${relatedItem}`}
                    underline="none"
                    className="btn m-2"
                    >
                {isLTR ?  <IoMdArrowBack className="cursor-pointer" /> 
                : <IoMdArrowForward className="cursor-pointer" />}
                </Link> */}
                <ItemDetailsTopCard
                    item={item}
                    colors={colors}
                    addItemToFavorites={addItemToFavorites} 
                    removeItemFromFavorites={removeItemFromFavorites}
                    userItemFavorites={userItemFavorites}
                />
            </Box>
            <Box className="mt-12 main-details-content flex flex-col justify-center items-center w-full">
                <Box className="p-2 w-full section__item-title flex flex-row justify-between items-center"
                    style={{    
                        direction: isLTR ? 'ltr' : 'rtl',  
                    }}>
                    {item?.name && <h4 className='mx-2 item-font'>{item?.name}</h4>}
                    {
                        item?.price > 0 ?
                        <p className="item-font mb-1">
                            {t("homeContainer.priceLabel")}{" "}
                            <span className="font-bold item-font">{formatPrice(priceParser(item?.price))}</span>
                            {item?.hasShow && (
                                <span className="font-normal">/{t("homeContainer.specialOffer")}</span>
                            )}
                        </p>
                        : null
                    }
                </Box>
                {
                    tagsRight ?
                        <Box className="flex flex-row justify-start items-center w-full"
                            style={{ 
                                direction: isLTR ? 'ltr' : 'rtl', 
                            }}
                        >
                            {tagsRight.map((tag, idx) => (
                                <Labels
                                    key={idx}
                                    tag={tag}
                                    colors={colors}
                                />
                                ))}
                        </Box>
                    : null
                }
                
                <Box className="flex flex-col justify-center items-center w-full">
                    <ItemDetailsImageContent item={item} />
                    {/* {
                        Array.isArray(item?.itemThreeDImages) && item.itemThreeDImages.length > 0 && (
                            <span className='btnY m-3 text-2xl' onClick={handleVirtualViewClick}>
                                {openViewer ? t("dashboard.closeThreeD") : t("dashboard.openThreeD")}
                            </span>
                        )
                    }
                    {
                        openViewer
                        ?
                        <PanoramicViewer />
                        : null
                    } */}
                    {
                        item?.listingDate ?
                            <Box className="mx-1 p-3 w-full flex flex-row justify-between items-center"
                                style={{ 
                                    direction: isLTR ? 'ltr' : 'rtl', 
                                }}
                            >
                                <span
                                    className='item-font'>
                                    {t("dashboard.listingDate")}:
                                </span>
                                {item?.listingDate &&
                                    new Date(item?.listingDate).toLocaleDateString()
                                }
                            </Box>
                        : null
                    }
                </Box>
                <Box className="relative agent-items-container flex justify-between w-full">
                    <Box className="flex flex-col justify-center items-center w-full">
                        {
                            item?.itemType ?
                            <Box className="p-6 w-full flex flex-row justify-between items-center"
                                style={{ 
                                    direction: isLTR ? 'ltr' : 'rtl', 
                                }}
                            >
                                <span 
                                    className='item-font'
                                    style={{
                                        borderBottom: `1px solid ${colors.grey[500]}`,
                                    }}
                                >{t(itemType)}
                                </span>
                                
                                {item?.itemType && (
                                    <span className='item-font'
                                        style={{
                                            borderBottom: `1px dashed ${colors.grey[500]}`,
                                        }}
                                        >{t(`${itemTypes}.${itemTypeKeyMap[item?.itemType] || item?.itemType}`)}
                                    </span>
                                )}
                            </Box>
                            : null
                        }
                        {
                            item?.itemTypes ?
                            <ItemTypes item={item} itemType={itemType} />
                            : null
                        }
                        {
                            item?.developerName ?
                            <Box className="p-6 w-full flex flex-row justify-between items-center"
                                style={{ 
                                    direction: isLTR ? 'ltr' : 'rtl', 
                                }}
                            >
                                <span 
                                    className='item-font'
                                    style={{
                                        borderBottom: `1px solid ${colors.grey[500]}`,
                                    }}
                                >{t("dashboard.developerName")}
                                </span>

                                {item?.developerName && (
                                    developerId ? (
                                        <Link
                                            to={`/developer/${developerId}`}
                                            className='item-font italic font-extrabold hover:text-customColor'
                                            style={{
                                                borderBottom: `1px dashed ${colors.grey[500]}`,
                                            }}
                                        >
                                            {item?.developerName}
                                        </Link>
                                    ) : (
                                        <span
                                            className='item-font italic font-extrabold text-gray-500'
                                            style={{
                                                borderBottom: `1px dashed ${colors.grey[500]}`,
                                            }}
                                        >
                                            {item?.developerName}
                                        </span>
                                    )
                                )}
                            </Box>
                            : null
                        }
                        {item?.projectName && (
                        <Box className="p-6 w-full flex flex-row justify-between items-center">
                            <h2 className="item-font">{t("dashboard.projectName")}</h2>
                            {projectItem?._id ? (
                            <Link className="project-link" to={`/project/${projectItem._id}`}>
                                <h4 className="mx-2 item-font">{item.name}</h4>
                            </Link>
                            ) : (
                            <h4 className="mx-2 item-font">{item.name}</h4>
                            )}
                        </Box>
                        )}
                        <AddressComponent item={item} colors={colors} />
                        {
                            item?.description ?
                            (
                                <DescriptionComponent item={item} colors={colors} />
                            )
                            : null
                        }
                        {
                            item.keyFeatures || item.video ?
                            <KeyFeaturesVideoSection item={item} />
                        : null}
                        {
                            item?.paymentPlan || item?.document ?
                            <DocumentPaymentPlanContent item={item} />
                        : null   
                        }
                        {
                            item?.locationFeatures || item?.locationDescription ?
                            (
                                <LocationMapFeatures colors={colors} item={item} />
                            )
                            : null
                        }
                        {
                            item?.units ?
                            <UnitsContainer item={item} />
                            :
                            null
                        }
                        {
                            Array.isArray(item?.floorPlans) && item.floorPlans.length > 0 ?
                            <FloorPlans item={item} />
                            :
                            null
                        }
                        {Array.isArray(item?.features) && item.features.length > 0 ? (
                            <Features item={item} />
                            ) : null}
                    </Box>
                    <aside className="item-fixed-aside flex justify-center"
                        style={{
                            position: "sticky",
                            bottom: isAsideVisible ? "" : "0px",
                            top: isAsideVisible ? "100px" : "",
                            right: "0px",
                            zIndex: 5,
                            overflowY: "auto",
                            maxWidth: "500px",
                            width: "90%",
                            maxHeight: "calc(100vh - 100px)",
                        }}
                        >
                        <AgentCard item={item} />
                    </aside>
                </Box>
                <InteractionComponent 
                    user={user || {}} 
                    item={item || {}} 
                    colors={colors}
                    commentItem={commentItem || (() => {})}
                    replyItem={replyItem || (() => {})}
                    editItemComment={editItemComment || (() => {})}
                    deleteItemComment={deleteItemComment || (() => {})}
                    onRate={onRate || (() => {})}
                    rating={rating || 0}
                    setRating={setRating || (() => {})}
                />
                <Box className="tags w-full mb-2"
                    style={{ 
                        direction: isLTR ? 'ltr' : 'rtl', 
                    }}
                >
                    {item?.tags && item?.tags.length > 0 ? (
                        <p
                        className="tags-title p-1 flex justify-center items-center"
                        style={
                            i18n.language === "en"
                            ? { borderLeft: "5px solid var(--color-primary)" }
                            : { borderRight: "5px solid var(--color-primary)" }
                        }
                        >
                        {t("tags")}
                        </p>
                    )
                    : null
                    }
                    {item?.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap">
                        {item.tags.map((tag, index) => (
                        <div key={index} className="tag m-1 cursor-pointer" onClick={() => handleTagNavigation(tag)}>
                            {tag}
                        </div>
                        ))}
                    </div>
                    )}
                </Box>
                <RelatedItems
                    relatedItems={relatedItems} 
                    RelatedItemPath={RelatedItemPath} 
                    relatedItem={relatedItem} 
                    similarItems={similarItems}
                />
            </Box>
        </Box>
    );
};

export default ItemCardDetails;