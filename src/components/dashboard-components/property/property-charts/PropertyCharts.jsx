import React from "react";
import PropertiesBarChart from "../propertiesBarChart/PropertiesBarChart";
import PropertiesCircleChart from "../propertiesCircleChart/PropertiesCircleChart";
import "../../ItemCharts.scss";
import { useTheme, Box } from "@mui/material";
import { tokens } from "../../../../theme";
import { useTranslation } from "react-i18next";



const PropertyCharts = ({properties})=> {
    // Translation
    const { t } = useTranslation();
    // Theme Colors Mode
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    return(
            <Box className="item-statistics flex flex-col">
                <h3
                    className="mb-3"
                    style={{
                        color: colors.grey[500],
                    }}>{t("dashboard.statistics")}</h3>
                <Box className="itemsCharts flex justify-center items-center">
                    <PropertiesBarChart properties={properties} />
                    <PropertiesCircleChart properties={properties} />
                </Box>
            </Box>
    )
}
export default PropertyCharts;