import React, { useEffect, useState, useContext, useCallback } from "react";
import {
  FILTER_PROPERTIES,
  selectFilteredProperties,
} from "../../../redux/features/property/filterSlice";
import PropertiesSectionContainer from "../../../components/global-components/PropertiesSectionContainer/PropertiesSectionContainer";
import { Context } from "../../../context/Context";
import { useDispatch } from "react-redux";
import { CALC_PROPERTYTYPE } from "../../../redux/features/property/propertySlice";
import PropertiesContainer from "../../../components/global-components/properties-container/PropertiesContainer";

const PropertyContainer = () => {
  // Context
  const { 
    properties, 
    currentItems,
    setCurrentItems, 
    search,
    setSearch,
  } = useContext(Context);
  const [activeFilters, setActiveFilters] = useState({});
  const [shows, setShows] = useState([]);  
  // dispatch
  const dispatch = useDispatch();

  // calculate properties
  useEffect(() => {
    dispatch(CALC_PROPERTYTYPE(properties));
  }, [dispatch, properties]);

  // Update shows when properties change
  useEffect(() => {
    if (properties.length > 0) {
      const hasShowProperties = properties.filter(property => property.hasShow === true);
      setShows(hasShowProperties);
    } else {
      setShows([]); // Reset shows if no properties
    }
  }, [properties]);

    // Filter properties
    useEffect(() => {
      dispatch(FILTER_PROPERTIES({ properties: shows, search, filters: activeFilters }));
    }, [shows, search, activeFilters, dispatch]);

    // This function updates the local state for filter criteria
    const handleApplyFilters = useCallback((newCriteria) => {
      setActiveFilters(newCriteria);
    }, []);
    

  return (
    <PropertiesSectionContainer 
      setCurrentItems={setCurrentItems}
      search={search}
      setSearch={setSearch}
      handleApplyFilters={handleApplyFilters}
      children={<PropertiesContainer
        currentItems={currentItems}
        items={shows} 
        itemPath="property"
      />}
      items={shows}
      selectFilteredItems={selectFilteredProperties}
    />
  );
};

export default PropertyContainer;
