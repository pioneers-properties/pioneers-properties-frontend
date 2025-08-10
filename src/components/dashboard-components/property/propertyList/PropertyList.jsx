import React, { useCallback, useState, useContext, useEffect } from "react";
import {
  FILTER_PROPERTIES,
  selectFilteredProperties,
} from "../../../../redux/features/property/filterSlice";
import TableItemsContainer from "./TableItemsContainer";
import { useTheme } from "@mui/material";
import { tokens } from "../../../../theme";
import PropertiesSectionContainer from "../../../global-components/PropertiesSectionContainer/PropertiesSectionContainer";
import { Context } from "../../../../context/Context";
import { useDispatch } from "react-redux";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import { deleteProperty } from "../../../../redux/features/property/propertySlice";




const PropertyList = ({
  properties, 
}) => {
  // Context
  const { 
    t,
    currentItems,
    setCurrentItems, 
    propertyTypeState,
    setPropertyTypeState,
    search,
    setSearch
  } = useContext(Context);
  const [activeFilters, setActiveFilters] = useState({});
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  // A hook to access the redux dispatch function
  const dispatch = useDispatch();
  
  const delProperty = async (id) => {
      await dispatch(deleteProperty(id));
  };

    // Confirm of Property Deleting Function
    const confirmDelete = (id) => {
        confirmAlert({
        title: "Delete Property",
        message: "Are you sure you want to delete this property.",
        buttons: [
            {
            label: "Delete",
            onClick: () => delProperty(id),
            },
            {
            label: "Cancel",
            // onClick: () => alert('Click No')
            },
        ],
        });
    };

  // Filter properties
  useEffect(() => {
    dispatch(FILTER_PROPERTIES({ properties, search, filters: activeFilters  }));
  }, [properties, search, activeFilters, dispatch]);

    
  // This function updates the local state for filter criteria
  const handleApplyFilters = useCallback((newCriteria) => {
    setActiveFilters(newCriteria);
  }, []);
  
  return (
    <div className="property-list dashboard-items-list">
      <div className="w-full flex flex-col justify-between items-center">
        <div className="flex flex-col justify-between my-3">
            <h3 style={{
              color: colors.grey[500],
            }}>
              {t("dashboard.inventoryItems")}
            </h3>
        </div>
          <PropertiesSectionContainer 
            setCurrentItems={setCurrentItems}
            itemTypeState={propertyTypeState}
            search={search}
            setSearch={setSearch}
            setItemTypeState={setPropertyTypeState}
            handleApplyFilters={handleApplyFilters}
            children={<TableItemsContainer 
              currentItems={currentItems}
              properties={properties} 
              confirmDelete={confirmDelete}  
              />}
            items={properties}
            selectFilteredItems={selectFilteredProperties}
          />
      </div>
    </div>
  );
};

export default PropertyList;