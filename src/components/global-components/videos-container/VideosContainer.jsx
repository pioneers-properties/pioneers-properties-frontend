import React, {useMemo} from 'react';
import { useContext } from 'react';
import { Context } from '../../../context/Context';
import { ItemCard } from '../item-card/ItemCard';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { MainCardItemSpinner } from '../MainCardItemSpinner';



const VideosContainer = ({items, itemPath}) => {
  const {currentVideos, shortenText} = useContext(Context);
   // Memoize translated current items
   const translatedCurrentVideos = useMemo(() => {
    return currentVideos.map((item) => {
      return item;
    });
  }, [currentVideos]);

  return (
    <div className="items-container mt-2 w-full flex flex-col justify-center items-center p-2">
        {items.length === 0 ? (
          <MainCardItemSpinner />
        ) : (
          <div className="w-full flex flex-col justify-center items-center">
            <Row className="w-full flex justify-center items-center p-2">
              {translatedCurrentVideos.map((item) => {
                const { _id, name, category, videoUrl, createdAt } = item;
                return (
                  <Col 
                    key={_id}
                    xs={10}
                    sm={6}
                    md={6}
                    lg={6}
                    >
                    <ItemCard 
                        _id={_id}
                        name={name}
                        category={category}
                        createdAt={createdAt}
                        videoUrl={videoUrl}
                        shortenText={shortenText}
                        detailsLink={`/${itemPath}/${_id}`}
                    />
                  </Col>
                );
              })}
            </Row>
          </div>
        )}
    </div>
  )
}

export default VideosContainer;
