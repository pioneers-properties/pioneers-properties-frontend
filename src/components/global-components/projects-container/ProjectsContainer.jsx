import React, {useMemo} from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { ListingCard } from '../listing-card/ListingCard';
import { SpinnerContainer } from '../spinner-container/SpinnerContainer';
import { selectIsLoading } from '../../../redux/features/project/projectSlice';
import { useSelector } from 'react-redux';
import { Context } from '../../../context/Context';
import { Box } from '@mui/material';

const ProjectsContainer = ({items, currentItems}) => {
  // Context for favorite and compare carts
  const { 
    addProjectToFavorites, 
    addProjectToComparisons,
    userProjectFavorites,
    userProjectCompares,
    removeProjectFromCompares,
    removeProjectFromFavorites,
  } = React.useContext(Context);
  const isLoading = useSelector(selectIsLoading);
  // Memoize translated current items
    const translatedCurrentItems = useMemo(() => {
    const source = (currentItems && currentItems.length > 0) ? currentItems : (items || []);
    return source.map((item) => {
      return {
          _id: item._id,
          name: item.name,
          developerName: item.developerName,
          description: item.description,
          itemTypes: item.itemTypes,
          price: item.price,
          image: item.image,
          hasShow: item.hasShow,
          isFeatured: item.isFeatured,
          isOffPlan: item.isOffPlan,
          status: item.status,
          units: item.units,
        };
    });
    }, [currentItems, items]);

  // console.log(items)

  return (
    <Box className="items-container mt-2 w-full flex flex-col overflow-hidden p-2">
          <Box className="items-container w-full flex flex-col overflow-hidden p-2">
                {isLoading || !translatedCurrentItems || (translatedCurrentItems.length === 0) ? (
                  <SpinnerContainer />
                ) : (
                    <>
                        <Row className="flex justify-center items-start p-2">
                          {translatedCurrentItems.map((item) => {
                            const {
                              _id, 
                              name, 
                              description,
                              developerName,
                              price,
                              image,
                              itemTypes,
                              units,
                              hasShow,
                              isFeatured,
                              isOffPlan,
                              status,
                              itemSlideImages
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
                                  key={_id}
                                  id={_id}
                                  name={name}
                                  developerName={developerName}
                                  description={description}
                                  itemTypes={itemTypes}
                                  units={units}
                                  image={image}
                                  price={price}
                                  hasShow= {hasShow}
                                  isFeatured={isFeatured}
                                  isOffPlan={isOffPlan}
                                  status={status}
                                  itemSlideImages={itemSlideImages}
                                  item={item}
                                  userItemFavorites={userProjectFavorites}
                                  userItemCompares={userProjectCompares}
                                  addItemToFavorites={addProjectToFavorites}
                                  addItemToCompares={addProjectToComparisons}
                                  removeItemFromFavorites={removeProjectFromFavorites}
                                  removeItemFromCompares={removeProjectFromCompares}
                                  itemPath="project"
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

export default ProjectsContainer;