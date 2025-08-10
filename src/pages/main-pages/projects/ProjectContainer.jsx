import React, { useCallback, useEffect, useState } from "react";
import {
  FILTER_PROJECTS,
  selectFilteredProjects,
} from "../../../redux/features/project/filterSlice";
import { useContext } from "react";
import { Context } from "../../../context/Context";
import { useDispatch } from "react-redux";
import { CALC_PROJECTOPTION, CALC_PROJECTTYPE } from "../../../redux/features/project/projectSlice";
import ProjectsSectionContainer from "../../../components/global-components/ProjectsSectionContainer/ProjectsSectionContainer";
import ProjectsContainer from "../../../components/global-components/projects-container/ProjectsContainer";


const ProjectContainer = () => {
  // Context
  const { 
    projects,  
    search,
    setSearch,
    currentItems,
    setCurrentItems, 
    projectTypeState,
    setProjectTypeState,
  } = useContext(Context);

  const [activeFilters, setActiveFilters] = useState({});
  // dispatch
  const dispatch = useDispatch();
  // calculate projects
  useEffect(() => {
    dispatch(CALC_PROJECTTYPE(projects));
  }, [dispatch, projects]);

  useEffect(() => {
    dispatch(CALC_PROJECTOPTION(projects));
  }, [dispatch, projects]);

  // Filter projects
  useEffect(() => {
    dispatch(FILTER_PROJECTS({ projects, search, filters: activeFilters  }));
  }, [projects, search, activeFilters, dispatch]);

  // This function updates the local state for filter criteria
  const handleApplyFilters = useCallback((newCriteria) => {
    setActiveFilters(newCriteria);
  }, []);

  return (
    <ProjectsSectionContainer 
      setCurrentItems={setCurrentItems}
      itemTypeState={projectTypeState}
      setItemTypeState={setProjectTypeState}
      setSearch={setSearch}
      search={search}
      handleApplyFilters={handleApplyFilters}
      children={<ProjectsContainer 
        currentItems={currentItems}
        items={projects} 
        itemPath="project"
        />}
      items={projects}
      selectFilteredItems={selectFilteredProjects}
    />
  );
};

export default ProjectContainer;