import React, { useContext, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Box } from "@mui/material";
import Header from "../../../components/dashboard-components/Header";
import DeveloperList from "../../../components/dashboard-components/developer/developerList/DeveloperList";
import DeveloperSummary from "../../../components/dashboard-components/developer/developerSummary/DeveloperSummary";
import useRedirectLoggedOutUser from "../../../customHook/useRedirectLoggedOutUser";
import { selectIsLoggedIn } from "../../../redux/features/auth/authSlice";
import { getDevelopers } from "../../../redux/features/developer/developerSlice";
import { Context } from "../../../context/Context";
import "react-confirm-alert/src/react-confirm-alert.css";
import i18n from "../../../translation/i18n";



const DevelopersDashboard = () => {
  useRedirectLoggedOutUser("/");
  // A hook to access the redux dispatch function
  const dispatch = useDispatch();
  // Context
  const { 
    t, 
    user,
  } = useContext(Context);

  // Selecting Login Status
  const isLoggedIn = useSelector(selectIsLoggedIn);
  // developer State Selecting
  const { developers, isError, message } = useSelector(
    (state) => state.developer
  )

    // Get the current language from i18n for the useEffect dependency
  const currentLanguage = i18n.language;

  // Effect of getting condition
  useEffect(() => {
      dispatch(getDevelopers());
  }, [dispatch, isLoggedIn, user, currentLanguage]);


  return (
    <Box className="w-full" p="20px">
    <Box display="flex" justifyContent="space-between" alignItems="center">
      <Header title={t("dashboard.dashboard.title")} subtitle={t("dashboard.dashboard.subtitle")} />
    </Box>
    <DeveloperSummary developers={developers} />
    <DeveloperList 
      developers={developers} 
      isError={isError}
      message={message}
      isLoggedIn={isLoggedIn}
    />
  </Box>
  )
}

export default DevelopersDashboard;