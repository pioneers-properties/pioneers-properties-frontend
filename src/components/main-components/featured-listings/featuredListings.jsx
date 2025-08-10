import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { getProperties } from '../../../redux/features/property/propertySlice';
import { ListingCard } from '../../global-components/listing-card/ListingCard';
import { SpinnerContainer } from '../../global-components/spinner-container/SpinnerContainer';
import { selectIsLoading } from '../../../redux/features/property/propertySlice';
import { Context } from '../../../context/Context';
import { Box } from '@mui/material';
import i18n from '../../../translation/i18n';

export const FeaturedListings = () => {
    const { 
        t, 
        addPropertyToFavorites, 
        addPropertyToComparisons,
        userPropertyFavorites,
        userPropertyCompares,
        removePropertyFromCompares,
        removePropertyFromFavorites,
    } = React.useContext(Context);
    const dispatch = useDispatch();
    const isLoading = useSelector(selectIsLoading);
    const [showAll, setShowAll] = useState(false);

    // Get all properties from Redux store
    const allListings = useSelector((state) => state.property.properties || []);

    // Filter only featured listings
    const featuredListings = allListings.filter(listing => listing.isFeatured);



    // Get the current language from i18n for the useEffect dependency
    const currentLanguage = i18n.language;

    // Effect of getting condition
    useEffect(() => {
        dispatch(getProperties());
    }, [dispatch, currentLanguage]);
    
    

    const translatedCurrentItems = useMemo(() => {
        return featuredListings.map((item) => {
            return {
                ...item,
            }
        });
    }, [featuredListings]);

    // Ensure itemsToShow is based on a valid array length
    const itemsToShow = showAll ? translatedCurrentItems : translatedCurrentItems.slice(0, 6);

    return (
        <div className='w-full flex flex-col justify-center items-center p-2 overflow-hidden mt-3'>
            <h2 className="text-center text-xl font-extrabold mb-1">
                {t("homeContainer.featuredListings.title")}
            </h2>
            <p className="text-center text-gray-400 text-sm mb-8">
                {t("homeContainer.featuredListings.description")}
            </p>
            <Box className="items-container w-full flex flex-col overflow-hidden p-2">
                {isLoading || !translatedCurrentItems || (translatedCurrentItems.length === 0) ? (
                    <SpinnerContainer />
                ) : (
                    <>
                        <Row className="flex justify-center items-start p-2">
                            {itemsToShow.map((item) => {
                                const {
                                    _id,
                                    name,
                                    description,
                                    itemType,
                                    image,
                                    price,
                                    beds,
                                    baths,
                                    cars,
                                    size,
                                    hasShow,
                                    isFeatured,
                                    isOffPlan,
                                    status,
                                    itemSlideImages,
                                } = item;
                                return (
                                    <Col 
                                    className={image ? '' : 'w-full h-full'}
                                    key={_id}
                                    xs={10}
                                    sm={6}
                                    md={6}
                                    lg={3}
                                    >
                                        <ListingCard
                                            id={_id}
                                            name={name}
                                            description={description}
                                            itemType={itemType}
                                            image={image}
                                            price={price}
                                            beds={beds}
                                            baths={baths}
                                            cars={cars}
                                            size={size}
                                            hasShow={hasShow}
                                            isFeatured={isFeatured}
                                            isOffPlan={isOffPlan}
                                            status={status}
                                            itemSlideImages={itemSlideImages}
                                            item={item}
                                            itemPath="property"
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
                        {translatedCurrentItems.length > 6 && (
                            <div className="flex justify-center mt-6">
                                <button
                                    className="px-6 py-2 rounded background-primary text-white hover:bg-customHoverColor transition"
                                    onClick={() => setShowAll(prev => !prev)}
                                >
                                    {showAll ? t("homeContainer.showLess") : t("homeContainer.showMore")}
                                </button>
                            </div>
                        )}
                    </>
                )}
            </Box>
        </div>
    );
};
