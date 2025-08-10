import React, { useEffect, useMemo, useState } from 'react';
import { useContext } from 'react';
import { Context } from '../../../context/Context';
import { ItemCard } from '../item-card/ItemCard';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { BlogPropertyArticle } from '../blog-property-article/BlogPropertyArticle';
import { useDispatch } from 'react-redux';
import { CALC_PROPERTYTYPE } from '../../../redux/features/property/propertySlice';
import { MainCardItemSpinner } from '../MainCardItemSpinner';
import { Box } from '@mui/material';

const BlogsContainer = ({ items, itemPath }) => {
  const { t, isLTR, currentBlogs, shortenText, properties } = useContext(Context);
  
  // State to control visibility of the aside
  const [isAsideVisible, setIsAsideVisible] = useState(true);

  // Memoize translated current items
  const translatedcurrentBlogs = useMemo(() => {
    return currentBlogs.map((item) => {
      return item;
    });
  }, [currentBlogs]);

  // Dispatch
  const dispatch = useDispatch();
  
  // Calculate properties
  useEffect(() => {
    dispatch(CALC_PROPERTYTYPE(properties));
  }, [dispatch, properties]);

  // Memoize translated current properties
  const translatedCurrentProperties = useMemo(() => {
    return properties.map((item) => {
      return item;
    });
  }, [properties]);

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

  // console.log("Translated Current Items:", translatedCurrentProperties);

  return (
    <Box className="relative flex flex-row justify-around w-full"
      style={{
        direction: isLTR ? 'rtl' : 'ltr',
      }}
    >
        {items.length === 0 ? (
          <MainCardItemSpinner />
        ) : (
          <>
            <div className="blogs-items-container mt-2 w-full flex flex-col justify-center items-center">
                <div className="blogs-container flex flex-col justify-center items-center">
                  <Row className="w-full flex justify-center items-center p-2 mt-2">
                    {translatedcurrentBlogs.map((item) => {
                      const { _id, name, description, category, image, createdAt, comments } = item;
                      return (
                        <Col
                          key={_id}
                          xs={10}
                          sm={10}
                          md={10}
                          lg={6}
                        >
                          <ItemCard
                            _id={_id}
                            name={name}
                            category={category}
                            description={description}
                            image={image}
                            shortenText={shortenText}
                            createdAt={createdAt}
                            comments={comments}
                            detailsLink={`/${itemPath}/${_id}`}
                          />
                        </Col>
                      );
                    })}
                  </Row>
                </div>
            </div>
            <aside className="aside-container mt-4 fixed-aside flex justify-center"
            style={{
              background: "var(--hover-color)",
              position: isAsideVisible ? "fixed" : "absolute",
              bottom: isAsideVisible ? "" : "0px",
              overflowY: "auto",
            }}
            >
              {/* Properties */}
              <section>
                <h2 className="text-sm mb-4">
                  {t("property.title")}
                </h2>
                {/* Properties articles */}
                {translatedCurrentProperties.map((item) => {
                  const {
                    _id,
                    name,
                    itemType,
                    image,
                    price,
                    beds,
                    baths,
                    cars,
                    size
                  } = item;
                  return (
                    <BlogPropertyArticle
                      key={_id}
                      id={_id}
                      name={name}
                      itemType={itemType}
                      image={image}
                      price={price}
                      beds={beds}
                      baths={baths}
                      cars={cars}
                      size={size}
                    />
                  );
                })}
              </section>
            </aside>
          </>
          )}
    </Box>
  )
}

export default BlogsContainer;
