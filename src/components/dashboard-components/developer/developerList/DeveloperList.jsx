import React, { useContext, useEffect } from "react";
import {
  FILTER_DEVELOPERS,
  selectFilteredDevelopers,
} from "../../../../redux/features/developer/filterSlice";
import TableItemsContainer from "./TableItemsContainer";
import { useTheme } from "@mui/material";
import { tokens } from "../../../../theme";
import { Context } from "../../../../context/Context";
import { useDispatch } from "react-redux";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import { deleteDeveloper, getDeveloper } from "../../../../redux/features/developer/developerSlice";
import { useParams } from "react-router-dom";
import DevelopersSectionContainer from "../../../global-components/DevelopersSectionContainer/DevelopersSectionContainer";




const DeveloperList = ({ 
  currentLanguage,
  isLoggedIn,
  message,
  isError,
}) => {
  // Context
  const { 
    t,
    search, 
    developers,
    setSearch,  
    currentDevelopers, 
    setCurrentDevelopers,
  } = useContext(Context);
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  // A hook to access the redux dispatch function
  const dispatch = useDispatch();
  // Use Params for id 
  const { id } = useParams();
  // Get developer Depend On Login Status
  useEffect(() => {
      if (isLoggedIn === true) {
        dispatch(getDeveloper(id));
      }

      if (isError) {
      console.log(message);
      }
  }, [isLoggedIn, isError, message, dispatch, currentLanguage]);


    // developers Filtering Side Effect
    useEffect(() => {
        dispatch(FILTER_DEVELOPERS({ developers, search }));
    }, [developers, search, dispatch]);

  
    const delDeveloper = async (id) => {
        await dispatch(deleteDeveloper(id));
    };

    // Confirm of developer Deleting Function
    const confirmDelete = (id) => {
        confirmAlert({
        title: "Delete developer",
        message: "Are you sure you want to delete this developer.",
        buttons: [
            {
            label: "Delete",
            onClick: () => delDeveloper(id),
            },
            {
            label: "Cancel",
            // onClick: () => alert('Click No')
            },
        ],
        });
    };
  return (
    <div className="developer-list dashboard-items-list">
      <div className="w-full flex flex-col justify-between items-center">
        <div className="flex flex-col justify-between my-3">
            <h3 style={{
              color: colors.grey[500],
            }}>
              {t("dashboard.inventoryItems")}
            </h3>
        </div>
          <DevelopersSectionContainer 
            setCurrentDevelopers={setCurrentDevelopers}
            children={<TableItemsContainer 
              currentDevelopers={currentDevelopers}
              developers={developers} 
              confirmDelete={confirmDelete}  
              />}
            selectFilteredItems={selectFilteredDevelopers}
            search={search}
            setSearch={setSearch}
          />
      </div>
    </div>
  );
};

export default DeveloperList;