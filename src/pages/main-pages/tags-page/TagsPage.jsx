import React, { useEffect, useState, useMemo, useCallback, useContext } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProperties } from "../../../redux/features/property/propertySlice";
import "./TagsPage.css"; // Optional: Add your styles here
import { tokens } from "../../../theme";
import { Box, useTheme } from '@mui/material';
import DOMPurify from "dompurify";
import TagsPageSpinner from "../../../components/global-components/TagsPageSpinner";
import ImageModel from "../../../components/global-components/ImageModel";
import { Context } from "../../../context/Context";

const TagsPage = () => {
  const { tag } = useParams(); // Get the tag from the URL parameter
  const [content, setContent] = useState([]); // State to store content related to the tag
  const [isLoading, setIsLoading] = useState(true); // State to manage loading state
  const { t, i18n } = useContext(Context); // Translation hook
  const dispatch = useDispatch();
  const [zoomedImage, setZoomedImage] = useState(null); // State for zoomed image
  const location = useLocation();
  const itemType = location.state?.itemType;
  const itemTypeKeyMap = location.state?.itemTypeKeyMap || {};
  const itemTypes = location.state?.itemTypes || {};
  
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Get properties from Redux state
  const { properties } = useSelector((state) => state.property);

  // Fetch properties when the component mounts
  useEffect(() => {
    dispatch(getProperties());
  }, [dispatch]);

  // Memoize the combined content array to avoid re-creating it on every render
  const allContent = useMemo(() => {
    return properties.map((property) => ({ ...property, type: "property" }));
  }, [properties]);

  // Memoize the function to filter content by tag
  const fetchContentByTag = useCallback(() => {
    setIsLoading(true);
    try {
      const filteredContent = allContent.filter((item) =>
        item.tags?.includes(tag)
      );
      setContent(filteredContent);
    } catch (error) {
      console.error("Error filtering content:", error);
    } finally {
      setIsLoading(false);
    }
  }, [allContent, tag]);

  // Trigger filtering whenever the tag or content changes
  useEffect(() => {
    fetchContentByTag();
  }, [fetchContentByTag]);

  const fetchedTag = (tag) => {
    if (i18n.language === 'en') {
      return tag; // Return the tag directly if the language is English
    } else {
      const matchingContent = content.find((item) => item.tags.includes(tag));
      if (matchingContent) {
        const tagIndex = matchingContent.tags.indexOf(tag);
        return matchingContent.tags_ar[tagIndex] || tag; // Fallback to the original tag if Arabic tag is not found
      }
      return tag; // Fallback to the original tag if no matching content is found
    }
  };

  // Memoize the function to handle image click
  const handleImageClick = useCallback((image) => {
    setZoomedImage(image);
  }, []);

  // Memoize the function to close zoomed image
  const closeZoomedImage = useCallback(() => {
    setZoomedImage(null);
  }, []);

  return (
    <div className="tags-page" style={{ direction: i18n.language === "ar" ? "rtl" : "ltr" }}>
      <h1 className="page-title flex justify-center items-center">
        {t("tag.contentTagged")}:{" "}
        <span className="tag-selected ml-2">{fetchedTag(tag)}</span>
      </h1>
      {isLoading ? (
        <TagsPageSpinner />
      ) : content.length > 0 ? (
        <div className="content-list mt-3 w-full">
          {content.map((item, index) => (
            <Box className="content-item mt-2" key={index}>
              <Box className="section__item-title flex justify-center items-center p-1 mt-2">
                {item?.name && <h4 className='item-title'>{i18n.language === 'en' ? item.name : item.name_ar}</h4>}
              </Box>
              <Box className="w-full mt-2 flex justify-center items-center">
                {item?.image && (
                  <span className='item-image'>
                    <img
                      className="cursor-pointer"
                      src={item.image.filePath}
                      alt={item.image.fileName}
                      onClick={() => handleImageClick(item.image.filePath)}
                    />
                    {zoomedImage && (
                      <ImageModel zoomedImage={zoomedImage} closeZoomedImage={closeZoomedImage} />
                    )}
                  </span>
                )}
              </Box>
              <Box className="w-full flex flex-col justify-center items-center">
                {item?.description && (
                  <Box className="p-3 section__item__description">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(i18n.language === 'en' ? item.description : item.description_ar),
                      }}
                    />
                  </Box>
                )}
                {item?.liveDemo && (
                  <Link
                    to={item?.liveDemo}
                    underline="none"
                    className="btn m-2">{t("dashboard.location")}</Link>
                )}
                {item?.itemType && (
                  <Box className="p-6 w-full flex flex-row justify-between items-center" style={{ direction: i18n.language === 'ar' ? 'rtl' : 'ltr' }}>
                    <span className='item-font' style={{ borderBottom: `1px solid ${colors.grey[500]}` }}>{t(itemType)}</span>
                    <span className='item-font' style={{ borderBottom: `1px dashed ${colors.grey[500]}` }}>
                      {t(`${itemTypes}.${itemTypeKeyMap[item?.itemType] || item?.itemType}`)}
                    </span>
                  </Box>
                )}
              </Box>
            </Box>
          ))}
        </div>
      ) : (
        <p className="mt-2">{t("tag.noTag")}.</p>
      )}
    </div>
  );
};

export default TagsPage;
