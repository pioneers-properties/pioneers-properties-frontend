import React, { useContext, useMemo } from 'react';
import { tokens } from "../../../theme";
import { Box, useTheme } from '@mui/material';
import {Link} from "react-router-dom";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import DeveloperDescriptionContainer from '../developer-description-container/DeveloperDescriptionContainer';
import { Context } from '../../../context/Context';
import { ListingCard } from '../listing-card/ListingCard';
import { useSelector } from 'react-redux';
import { SpinnerContainer } from '../spinner-container/SpinnerContainer';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { selectIsLoading } from '../../../redux/features/project/projectSlice';


const DeveloperCardDetails = ({ 
        item, 
        relatedProjects,
        relatedProperties,
 }) => {
    // Theme Colors Mode
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    // App Context
    const { 
        t, 
        isLTR, 
        addPropertyToFavorites,
        addPropertyToComparisons,
        userPropertyFavorites,
        userPropertyCompares,
        removePropertyFromCompares,
        removePropertyFromFavorites,
      } = useContext(Context); // Initialize translation function

    const isLoading = useSelector(selectIsLoading);
    const translatedCurrentItems = useMemo(() => {
      const source = [...(relatedProjects || []), ...(relatedProperties || [])]; // Combine relatedProjects and relatedProperties
      return source.map((item) => ({
        _id: item._id || item.id || item.property_id || null, // Added fallback for id and property_id
        name: item.name,
        developerName: item.developerName,
        description: item.description,
        itemType: item.itemType,
        price: item.price,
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
    }));
    }, [relatedProjects, relatedProperties]);


    return (
        <Box className="relative flex flex-col justify-center items-center">
            <Box 
                className="fixed top-bar-content flex justify-between items-center w-full"
                sx={{
                    backgroundColor: colors.grey[900],
                    direction: isLTR ? 'ltr' : 'rtl', 
                }}
            >
                <Link
                    to={`/developers`}
                    underline="none"
                    className="btn m-2"
                    >
                {isLTR ?  <IoMdArrowBack className="cursor-pointer" /> 
                : <IoMdArrowForward className="cursor-pointer" />}
                </Link>
            </Box>
            <Box className="mt-12 main-details-content flex flex-col justify-center items-center w-full">
                <Box className="relative agent-items-container flex justify-between w-full">
                    <Box className="flex flex-col justify-center items-center w-full">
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
                                    <span className='item-font italic font-extrabold'
                                        style={{
                                            borderBottom: `1px dashed ${colors.grey[500]}`,
                                        }}
                                        >
                                            {item?.developerName}
                                    </span>
                                )}
                            </Box>
                            : null
                        }
                        {
                            item?.description ?
                            (
                                <DeveloperDescriptionContainer item={item} />
                            )
                            : null
                        }
                        <Box className="mt-2 mb-2 items-container w-full overflow-hidden flex flex-col justify-center items-center">
                            {isLoading || !translatedCurrentItems || (translatedCurrentItems.length === 0) ? (
                                <SpinnerContainer />
                            ) : (
                                <Box className="flex flex-col justify-center items-center rounded-xl p-4 sm:p-6 mx-auto shadow-sm" style={{ width: "90%", border: `1px solid ${colors.grey[500]}` }}>
                                    <h2 className="text-center m-4" style={{ color: colors.grey[500] }}>
                                        {t("relatedItems")}
                                    </h2>
                                    <Row className="flex justify-center items-start p-2">
                                        {translatedCurrentItems.map((item, index) => {
                                        const {
                                            _id, 
                                            name, 
                                            developerName,
                                            description,
                                            price,
                                            itemType, 
                                            image,
                                            beds,
                                            baths,
                                            cars,
                                            hasShow,
                                            isFeatured,
                                            isOffPlan,
                                            status,
                                            itemSlideImages,
                                            area, // Added area
                                            bathrooms, // Added bathrooms
                                            bedrooms, // Added bedrooms
                                        } = item;
                                        return (
                                            <Col 
                                                className={image ? '' : 'w-full h-full'}
                                                key={index}
                                                xs={12}
                                                sm={6}
                                                md={6}
                                                lg={translatedCurrentItems.length > 1 ? 4 : 6} 
                                            >
                                            <ListingCard
                                                key={index}
                                                id={_id}
                                                name={name}
                                                developerName={developerName}
                                                description={description}
                                                itemType={itemType}
                                                image={image}
                                                price={price}
                                                beds={beds}
                                                baths={baths}
                                                cars={cars}
                                                area={area}
                                                bathrooms={bathrooms}
                                                bedrooms={bedrooms}
                                                hasShow={hasShow}
                                                isFeatured={isFeatured}
                                                isOffPlan={isOffPlan}
                                                status={status}
                                                itemSlideImages={itemSlideImages}
                                                item={item}
                                                itemPath={relatedProjects && relatedProjects.some(p => p._id === item._id) ? "project" : "property"}
                                                addItemToFavorites={addPropertyToFavorites}
                                                addItemToCompares={addPropertyToComparisons}
                                                userItemFavorites={userPropertyFavorites}
                                                userItemCompares={userPropertyCompares}
                                                removeItemFromCompares={removePropertyFromCompares}
                                                removeItemFromFavorites={removePropertyFromFavorites}
                                            />
                                            </Col>
                                        );
                                        })}
                                    </Row>
                                </Box>
                        )}
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default DeveloperCardDetails;