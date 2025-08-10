import React, { useContext, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Box } from "@mui/material";
import Header from "../../../components/dashboard-components/Header";
import PropertyList from "../../../components/dashboard-components/property/propertyList/PropertyList";
import PropertySummary from "../../../components/dashboard-components/property/propertySummary/PropertySummary";
import PropertyCharts from "../../../components/dashboard-components/property/property-charts/PropertyCharts";
import useRedirectLoggedOutUser from "../../../customHook/useRedirectLoggedOutUser";
import { selectIsLoggedIn } from "../../../redux/features/auth/authSlice";
import { CALC_PROPERTYTYPE, getProperties } from "../../../redux/features/property/propertySlice";
// import Loader from "../../../components/global-components/Loader";
import { Context } from "../../../context/Context";
import "react-confirm-alert/src/react-confirm-alert.css";
import i18n from "../../../translation/i18n";



const PropertiesDashboard = () => {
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
  // Property State Selecting
  const { properties, isError, message } = useSelector(
    (state) => state.property
  );

  // calculate properties
  useEffect(() => {
    dispatch(CALC_PROPERTYTYPE(properties));
  }, [dispatch, properties]);

    // Get the current language from i18n for the useEffect dependency
  const currentLanguage = i18n.language;

  // Effect of getting condition
  useEffect(() => {
      if (isLoggedIn && (user?.role === "admin" || user?.role === "superadmin" || user?.role === "author")) {
        dispatch(getProperties());
      }
  }, [dispatch, isLoggedIn, user, currentLanguage]);


  return (
    <Box className="w-full" p="20px">
    <Box display="flex" justifyContent="space-between" alignItems="center">
      <Header title={t("dashboard.dashboard.title")} subtitle={t("dashboard.dashboard.subtitle")} />
    </Box>
    <PropertySummary properties={properties} />
    <PropertyCharts properties={properties} />
    <PropertyList 
      properties={properties} 
      isError={isError}
      message={message}
      isLoggedIn={isLoggedIn}
    />
  </Box>
  )
}

export default PropertiesDashboard;