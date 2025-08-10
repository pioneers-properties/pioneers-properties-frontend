import React, {useMemo} from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { ListingCard } from '../listing-card/ListingCard';
import { SpinnerContainer } from '../spinner-container/SpinnerContainer';
import { selectIsLoading } from '../../../redux/features/property/propertySlice';
import { useSelector } from 'react-redux';
import { Context } from '../../../context/Context';
import { Box } from '@mui/material';

const PropertiesContainer = ({items, currentItems}) => {
  // Context for favorite and compare carts
  const { 
    addPropertyToFavorites,
    addPropertyToComparisons,
    userPropertyFavorites,
    userPropertyCompares,
    removePropertyFromCompares,
    removePropertyFromFavorites,
} = React.useContext(Context);
  const isLoading = useSelector(selectIsLoading);
  const translatedCurrentItems = useMemo(() => {
    const source = currentItems ?? items ?? [];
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
  }, [currentItems, items]);


  // console.log(items);

  return (
    <Box className="items-container mt-2 w-full flex flex-col overflow-hidden p-2">
          <Box className="items-container w-full flex flex-col overflow-hidden p-2">
                {isLoading || !translatedCurrentItems || (translatedCurrentItems.length === 0) ? (
                    <SpinnerContainer />
                ) : (
                    <>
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
                                xs={10}
                                sm={6}
                                md={6}
                                lg={3} 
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
                                  area={area} // Added area
                                  bathrooms={bathrooms} // Added bathrooms
                                  bedrooms={bedrooms} // Added bedrooms
                                  hasShow= {hasShow}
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
                    </>
            )}
          </Box>
    </Box>
  )
}

export default PropertiesContainer;