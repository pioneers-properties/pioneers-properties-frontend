import React, {useMemo} from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { DeveloperCard } from '../developerCard/DeveloperCard';
import { SpinnerContainer } from '../spinner-container/SpinnerContainer';
import { selectIsLoading } from '../../../redux/features/property/propertySlice';
import { useSelector } from 'react-redux';
import { Box } from '@mui/material';

const DevelopersContainer = ({items, currentDevelopers}) => {
  const isLoading = useSelector(selectIsLoading);
  const translatedCurrentDevelopers = useMemo(() => {
    const source = currentDevelopers ?? items ?? [];
    return source.map((item) => ({
      _id: item._id || item.id || null,
      developerName: item.developerName,
      description: item.description,
      image: item.image,
    }));
  }, [currentDevelopers, items]);


  // console.log(items)

  return (
          <Box className="items-container w-full flex flex-col overflow-hidden p-2">
                {isLoading || !translatedCurrentDevelopers || (translatedCurrentDevelopers.length === 0) ? (
                    <SpinnerContainer />
                ) : (
                    <>
                        <Row className="flex justify-center items-start p-2">
                          {translatedCurrentDevelopers.map((item, index) => {
                            const {
                              _id,
                              developerName,
                              description,
                              image,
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
                                <DeveloperCard
                                  key={index}
                                  id={_id}
                                  item={item}
                                  developerName={developerName}
                                  description={description}
                                  image={image}
                                  itemPath="developer"
                                />
                              </Col>
                            );
                          })}
                        </Row>
                    </>
            )}
          </Box>
  )
}

export default DevelopersContainer;