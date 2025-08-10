import React, { useContext, useEffect } from "react";
import {
  FILTER_PROJECTS,
  selectFilteredProjects,
} from "../../../../redux/features/project/filterSlice";
import TableItemsContainer from "./TableItemsContainer";
import { useTheme } from "@mui/material";
import { tokens } from "../../../../theme";
import { Context } from "../../../../context/Context";
import { useDispatch } from "react-redux";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import { deleteProject, getProject } from "../../../../redux/features/project/projectSlice";
import { useParams } from "react-router-dom";
import ProjectsSectionContainer from "../../../global-components/ProjectsSectionContainer/ProjectsSectionContainer";
import { useState } from "react";




const ProjectList = ({
  projects, 
  currentLanguage,
  isLoggedIn,
  message,
  isError,
}) => {
  // Context
  const { 
    t,
    search, 
    setSearch, 
    setProjectTypeState, 
    projectTypeState, 
  } = useContext(Context);
  const [ currentItems, setCurrentItems ] = useState([]);
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  // A hook to access the redux dispatch function
  const dispatch = useDispatch();
  // Use Params for id 
  const { id } = useParams();
  // Get project Depend On Login Status
  useEffect(() => {
      if (isLoggedIn === true) {
          dispatch(getProject(id));
      }

      if (isError) {
      console.log(message);
      }
  }, [isLoggedIn, isError, message, dispatch, currentLanguage]);


    // projects Filtering Side Effect
    useEffect(() => {
        dispatch(FILTER_PROJECTS({ projects, search }));
    }, [projects, search, dispatch]);

  
    const delProject = async (id) => {
        await dispatch(deleteProject(id));
    };

    // Confirm of project Deleting Function
    const confirmDelete = (id) => {
        confirmAlert({
        title: "Delete project",
        message: "Are you sure you want to delete this project.",
        buttons: [
            {
            label: "Delete",
            onClick: () => delProject(id),
            },
            {
            label: "Cancel",
            // onClick: () => alert('Click No')
            },
        ],
        });
    };
  return (
    <div className="project-list dashboard-items-list">
      <div className="w-full flex flex-col justify-between items-center">
        <div className="flex flex-col justify-between my-3">
            <h3 style={{
              color: colors.grey[500],
            }}>
              {t("dashboard.inventoryItems")}
            </h3>
        </div>
          <ProjectsSectionContainer 
            setCurrentItems={setCurrentItems}
            itemTypeState={projectTypeState}
            setItemTypeState={setProjectTypeState}
            children={<TableItemsContainer 
              currentItems={currentItems}
              projects={projects} 
              confirmDelete={confirmDelete}  
              />}
            items={projects}
            selectFilteredItems={selectFilteredProjects}
            search={search}
            setSearch={setSearch}
          />
      </div>
    </div>
  );
};

export default ProjectList;