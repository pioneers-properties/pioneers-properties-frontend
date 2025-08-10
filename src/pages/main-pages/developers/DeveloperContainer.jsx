import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  FILTER_DEVELOPERS,
  selectFilteredDevelopers,
} from "../../../redux/features/developer/filterSlice";
import { CALC_DEVELOPERNAME } from "../../../redux/features/developer/developerSlice";
import DevelopersContainer from "../../../components/global-components/developers-container/DevelopersContainer";
import DevelopersSectionContainer from "../../../components/global-components/DevelopersSectionContainer/DevelopersSectionContainer";
import { useContext } from "react";
import { Context } from "../../../context/Context";

const DeveloperContainer = () => {
  // Context 
  const { 
    developers, 
    search, 
    setSearch, 
    currentDevelopers,
    setCurrentDevelopers,
  } = useContext(Context);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(FILTER_DEVELOPERS({ developers, search }));
  }, [developers, search, dispatch]);

  useEffect(() => {
    dispatch(CALC_DEVELOPERNAME(developers));
  }, [dispatch, developers]);

  return (
    <DevelopersSectionContainer
      setCurrentDevelopers={setCurrentDevelopers}
      children={<DevelopersContainer 
        items={developers} 
        currentDevelopers={currentDevelopers}
        itemPath="developer" 
        />}
      items={developers}
      selectFilteredItems={selectFilteredDevelopers}
      search={search}
      setSearch={setSearch}
    />
  );
};

export default DeveloperContainer;