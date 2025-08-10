import React, { useEffect } from "react";
import "../../ItemSummary.scss";
import CategoryIcon from '@mui/icons-material/Category';
import { BiCategory } from "react-icons/bi";
import InfoBox from "../../infoBox/InfoBox";
import { useDispatch, useSelector } from "react-redux";
import {
  CALC_PROPERTYTYPE,
  selectPropertyType,
} from "../../../../redux/features/property/propertySlice";
import { useTheme } from "@mui/material";
import { tokens } from "../../../../theme";
import { useTranslation } from "react-i18next";


// Icons
const productIcon = <CategoryIcon size={40} color="#fff" />;
const propertyTypeIcon = <BiCategory size={40} color="#fff" />;


const PropertySummary = ({ properties }) => {
  // Translation
  const { t } = useTranslation();
  // A hook to access the redux dispatch function.
  const dispatch = useDispatch();
  // A hook to access the redux store's state.
  const itemType = useSelector(selectPropertyType);

  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Calculating properties
useEffect(() => {
  dispatch(CALC_PROPERTYTYPE(properties));
}, [dispatch, properties]);

  return (
    <div className="item-summary">
      <h3
        className="mb-3"
        style={{
          color: colors.grey[500],
        }}>{t("dashboard.inventoryStats")}</h3>
      <div className="info-summary flex justify-center items-center">
        <InfoBox
          icon={productIcon}
          title={t("dashboard.totalProperties")}
          count={properties.length}
          bgColor="card1"
        />
        <InfoBox
          icon={propertyTypeIcon}
          title={t("dashboard.allPropertiesTypes")}
          count={itemType.length}
          bgColor="card4"
        />
      </div>
    </div>
  );
};

export default PropertySummary;
