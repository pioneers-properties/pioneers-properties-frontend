import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Context } from '../../../context/Context';
import { useDispatch, useSelector } from 'react-redux';
import { getProperties } from '../../../redux/features/property/propertySlice';
import PropertyOptionContent from '../property-opion-content/PropertyOpionContent';
import PropertyOptionFilter from '../../global-components/property-option-filter/PropertyOptionFilter';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Box, Skeleton } from '@mui/material'; // Import Skeleton from Material-UI

const PropertyOptionContainer = () => {
    const { 
        t, 
        isLTR,
        optionState,
    } = useContext(Context);
    const dispatch = useDispatch();
    
    // Get all properties from Redux store
    const propertiesItems = useSelector((state) => state.property.properties || []);

    // Fetch properties and projects
    useEffect(() => {
        dispatch(getProperties());
    }, [dispatch]);

    // Translate properties items based on language
    const translatedCurrentPropertiesItems = useMemo(() => {
        return propertiesItems.map((item) => {
            return item;
        });
    }, [propertiesItems]);

    // Filter for residential and commercial items
    const residentialItems = useMemo(
        () => [
            ...translatedCurrentPropertiesItems.filter(item => item.propertyOption === 'residential'),
        ],
        [translatedCurrentPropertiesItems]
    );

    const commercialItems = useMemo(
        () => [
            ...translatedCurrentPropertiesItems.filter(item => item.propertyOption === 'commercial'),
        ],
        [translatedCurrentPropertiesItems]
    );

    // State to manage the visibility of items
    const [showMore, setShowMore] = useState(false);

    // Loading state
    const isLoading = propertiesItems.length === 0;
    return (
        <div className="flex flex-col items-center justify-center h-full w-full">
            <div className="mb-4 w-full">
                <PropertyOptionFilter />
            </div>
            <Box className="property-ption-container flex items-center justify-center">
                {isLoading ? (
                    <Box className="w-full h-full flex flex-col items-center justify-center">
                        <Box className="flex flex-row items-center justify-around w-full">
                            <Skeleton variant="text" width={150} height={40} />
                            <Skeleton variant="text" width={150} height={40} />
                        </Box>
                        <Row className="flex justify-center items-center w-full">
                          {Array.from({ length: 4 }).map((_, index) => (
                            <Col
                                className='mt-2 flex justify-center items-center'
                                key={index}
                                xs={12}
                                sm={12}
                                md={6}
                                lg={6}
                            >
                                <Skeleton variant="rectangular" width={400} height={300} />
                            </Col>
                        ))}
                        </Row>
                    </Box>
                ) : (
                    <Box className="w-full h-full flex flex-col items-center justify-center">
                        {residentialItems.length > 0 && optionState === "residential" && 
                            <Box className="w-full h-full flex flex-col items-center justify-center">
                                <h2 className="text-xl font-extrabold mb-4">{t("property.residentialContent.title")}</h2>
                                <p className="text-center text-gray-400 text-sm mb-8">{t("property.residentialContent.desc")}</p>
                                {/* residentialItems count badge in the top-right corner */}
                                {Array.isArray(residentialItems) && (
                                    <Box className="flex flex-row items-center justify-around w-full p-2"
                                        style={{ 
                                            direction: !isLTR ? 'rtl' : 'ltr',
                                         }}
                                    >
                                        <span className="text-gray-500 text-xs font-semibold">{t("homeContainer.itemsCount")}</span>
                                        <span className="background-primary text-white text-xs font-bold px-2 py-1 rounded shadow">
                                            {residentialItems.length}
                                        </span>
                                    </Box>
                                )}
                                <Row className="residential-content w-full flex justify-center items-start p-2">
                                    {residentialItems.slice(0, showMore ? residentialItems.length : 2).map((item) => {
                                        const { _id, image, itemType, area } = item;
                                        return (
                                            <Col 
                                                key={_id}
                                                xs={12}
                                                sm={12}
                                                md={6}
                                                lg={6}
                                            >
                                                <PropertyOptionContent 
                                                    image={image}
                                                    itemType={itemType}
                                                    area={area}
                                                    item={item}
                                                />
                                            </Col>
                                        );
                                    })}
                                </Row>
                            </Box>
                        }
                        {commercialItems.length > 0 && optionState === "commercial" &&  
                            <Box className="w-full h-full flex flex-col items-center justify-center">
                                <h1 className="text-2xl font-bold mb-4">{t("property.commercialContent.title")}</h1>
                                <p className="text-center text-gray-400 text-sm mb-8">{t("property.commercialContent.desc")}</p>
                                {/* commercialItems count badge in the top-right corner */}
                                {Array.isArray(commercialItems) && (
                                    <Box className="flex flex-row items-center justify-around w-full p-2"
                                     style={{ 
                                            direction: !isLTR ? 'rtl' : 'ltr',
                                    }}
                                    >
                                        <span className="text-gray-500 text-xs font-semibold">{t("homeContainer.itemsCount")}</span>
                                        <span className="background-primary text-white text-xs font-bold px-2 py-1 rounded shadow">
                                            {commercialItems.length}
                                        </span>
                                    </Box>
                                )}
                                <Row className="commercial-content w-full flex justify-center items-start p-2">
                                    {commercialItems.slice(0, showMore ? commercialItems.length : 2).map((item) => {
                                        const { _id, image, itemType, area } = item;
                                        return (
                                            <Col 
                                                key={_id}
                                                xs={12}
                                                sm={12}
                                                md={6}
                                                lg={6}
                                            >
                                                <PropertyOptionContent 
                                                    image={image}
                                                    itemType={itemType}
                                                    area={area}
                                                    item={item}
                                                />
                                            </Col>
                                        );
                                    })}
                                </Row>
                            </Box>
                        }
                    <button 
                        className="px-6 py-2 rounded background-primary text-white hover:bg-customHoverColor transition"
                        onClick={() => setShowMore(!showMore)}
                    >
                        {showMore ? t("homeContainer.showLess") : t("homeContainer.showMore")}
                    </button>
                    </Box>
                )}
            </Box>
        </div>
    );
}

export default PropertyOptionContainer;