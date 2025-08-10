import React, { useCallback, useEffect, useState } from "react";
import {
  FILTER_PROPERTIES,
  selectFilteredProperties,
} from "../../../redux/features/property/filterSlice";
import PropertiesSectionContainer from "../../../components/global-components/PropertiesSectionContainer/PropertiesSectionContainer";
import { useContext } from "react";
import { Context } from "../../../context/Context";
import { useDispatch } from "react-redux";
import { CALC_PROPERTYOPTION, CALC_PROPERTYTYPE } from "../../../redux/features/property/propertySlice";
import PropertiesContainer from "../../../components/global-components/properties-container/PropertiesContainer";


const PropertyContainer = () => {
  // Context
  const { 
    search,
    setSearch,
    properties, 
    currentItems,
    setCurrentItems, 
  } = useContext(Context);
  const [activeFilters, setActiveFilters] = useState({});
  // dispatch
  const dispatch = useDispatch();
    // calculate properties
    useEffect(() => {
      dispatch(CALC_PROPERTYTYPE(properties));
    }, [dispatch, properties]);

    // calculate properties option
    useEffect(() => {
      dispatch(CALC_PROPERTYOPTION(properties));
    }, [dispatch, properties]);

    // Filter properties
    useEffect(() => {
      dispatch(FILTER_PROPERTIES({ properties, search, filters: activeFilters  }));
    }, [properties, search, activeFilters, dispatch]);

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
        items={properties} 
        itemPath="property"
        />}
      items={properties}
      selectFilteredItems={selectFilteredProperties}
    />
  );
};

export default PropertyContainer;