import React, { useContext, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getProperty,
  selectProperty,
  selectIsLoading,
  getRelatedProperties,
  commentItem,
  replyItem,
  editComment,
  deleteComment,
} from "../../../redux/features/property/propertySlice";
import PropertyItem from "./PropertyItem";
import ItemSpinner from "../../../components/global-components/ItemSpinner";
import { Context } from '../../../context/Context';
import { getProjects } from '../../../redux/features/project/projectSlice';

const Property = () => {
  const { projects, developers, properties, i18n, setSceneXmlPath } = useContext(Context);
  const { id } = useParams(); // Removed `source`
  const dispatch = useDispatch();
  const currentLanguage = i18n.language;

  const [property, setProperty] = useState(null);
  const [projectItem, setProjectItem] = useState(null);
  const [developerId, setDeveloperId] = useState("");
  const propertyItem = useSelector(selectProperty);
  const isLoading = useSelector(selectIsLoading);
  const relatedProperties = useSelector((state) => state.property.relatedProperties);



  useEffect(() => {
    if (!property) {
      dispatch(getProperty(id))
        .then((data) => {
          setSceneXmlPath(data.sceneXml);
        })
        .catch((error) => {
          console.error('Error fetching property:', error);
        });
    } else {
      setSceneXmlPath(property.sceneXml);
    }
  }, [id, property, dispatch, setSceneXmlPath]);

  // Fetch projects
  useEffect(() => {
    dispatch(getProjects());
  }, [dispatch, currentLanguage]);

  // Set property and fetch related
  useEffect(() => {
    if (propertyItem) {
      setProperty(propertyItem);
      if (propertyItem.itemType && id) {
        dispatch(getRelatedProperties({ itemType: propertyItem.itemType, propertyId: id }));
      }
    }
  }, [propertyItem, dispatch, id, currentLanguage]);

  // Match related project
  useEffect(() => {
    if (property && projects.length) {
      const foundProject = projects.find(p => p.name === property.projectName);
      if (foundProject) setProjectItem(foundProject);
    }
  }, [property, projects]);

  // Match related developer
  useEffect(() => {
    if (properties && developers) {
      const matchedDevelopers = developers.find((developer) =>
        properties.some((property) => property.developerName === developer.developerName)
      );
      if (matchedDevelopers) {
        setDeveloperId(matchedDevelopers.id || matchedDevelopers._id || "");
      } else {
        setDeveloperId("");
      }
    }
  }, [properties, developers]);

  if (isLoading || !property) {
    return (
      <Box className="flex justify-center items-center w-full">
        <ItemSpinner relatedItems={relatedProperties} />
      </Box>
    );
  }

  return (
    <Box className='mt-3' id="property">
      <PropertyItem
        relatedItems={relatedProperties}
        projectItem={projectItem}
        developerId={developerId}
        item={property}
        commentItem={commentItem}
        replyItem={replyItem}
        editItemComment={editComment}
        deleteItemComment={deleteComment}
      />
    </Box>
  );
};

export default Property;
