import React, { useContext, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Box } from "@mui/material";
import Header from "../../../components/dashboard-components/Header";
import PropertyList from "../../../components/dashboard-components/property/propertyList/PropertyList";
import PropertySummary from "../../../components/dashboard-components/property/propertySummary/PropertySummary";
import PropertyCharts from "../../../components/dashboard-components/property/property-charts/PropertyCharts";
import useRedirectLoggedOutUser from "../../../customHook/useRedirectLoggedOutUser";
import { selectIsLoggedIn } from "../../../redux/features/auth/authSlice";
import { Context } from "../../../context/Context";
import { CALC_PROPERTYTYPE, getMyProperties } from "../../../redux/features/property/propertySlice";

const UserProperties = () => {
    useRedirectLoggedOutUser("/login");
    const dispatch = useDispatch();

    const { t, user } = useContext(Context);
    const isLoggedIn = useSelector(selectIsLoggedIn);
    const { properties, isError, message } = useSelector((state) => state.property);

    // Calculate properties
    useEffect(() => {
        dispatch(CALC_PROPERTYTYPE(properties));
    }, [dispatch, properties]);

    // Effect of getting properties based on user role
    useEffect(() => {
        if (isLoggedIn && (user?.role === "seller" || user?.role === "agent")) {
            dispatch(getMyProperties());
        }
    }, [dispatch, isLoggedIn, user]);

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
    );
}

export default UserProperties;
