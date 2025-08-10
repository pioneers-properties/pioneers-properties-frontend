import React, { useContext, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { 
  getDeveloper, 
  selectDeveloper, 
  selectIsLoading, 
} from "../../../redux/features/developer/developerSlice";
import DeveloperItem from "./DeveloperItem";
import ItemSpinner from "../../../components/global-components/ItemSpinner";
import { Context } from '../../../context/Context';
import { CALC_PROJECTOPTION, CALC_PROJECTTYPE } from "../../../redux/features/project/projectSlice";
import { CALC_PROPERTYOPTION, CALC_PROPERTYTYPE } from "../../../redux/features/property/propertySlice";




const Developer = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { i18n, projects, properties } = useContext(Context);
    // Get the current language from i18n for the useEffect dependency
    const currentLanguage = i18n.language;
    const [developer, setDeveloper] = useState(null);
    const [relatedProjects, setRelatedProjects] = useState([]);
    const [relatedProperties, setRelatedProperties] = useState([]);
    const developerItem = useSelector(selectDeveloper);
    const isLoading = useSelector(selectIsLoading);
    
    // Fetch developer data
    useEffect(() => {
        dispatch(getDeveloper(id));
    }, [dispatch, id, currentLanguage]);

    // Update developer state and fetch related developers
    useEffect(() => {
      if (developerItem) {
          setDeveloper(developerItem);
      }
    }, [developerItem, dispatch, id, currentLanguage]);

    // calculate projects
    useEffect(() => {
    dispatch(CALC_PROJECTTYPE(projects));
    }, [dispatch, projects]);

    useEffect(() => {
    dispatch(CALC_PROJECTOPTION(projects));
    }, [dispatch, projects]);

    // calculate propeerties
    useEffect(() => {
    dispatch(CALC_PROPERTYTYPE(properties));
    }, [dispatch, properties]);

    useEffect(() => {
    dispatch(CALC_PROPERTYOPTION(properties));
    }, [dispatch, properties]);


    useEffect(() => {
    if (developer && (projects || properties)) {
      const filteredProjects = projects.filter(
        (project) => project.developerName === developer.developerName
      );
      const filteredProperties = properties.filter(
        (property) => property.developerName === developer.developerName
      );
      setRelatedProjects(filteredProjects);
      setRelatedProperties(filteredProperties);
    }
  }, [developer, projects, properties]);
    
    // Show loader while fetching data
    if (isLoading || !developer) {
        return (
            <Box className="flex justify-center items-center w-full">
                <ItemSpinner itemPath="/developers" />
            </Box>
        );
    }
    return (
        <Box className='mt-3' id="developer">
            <DeveloperItem 
                item={developer} 
                relatedProjects={relatedProjects}
                relatedProperties={relatedProperties}
            />
        </Box>
    );
};

export default Developer;