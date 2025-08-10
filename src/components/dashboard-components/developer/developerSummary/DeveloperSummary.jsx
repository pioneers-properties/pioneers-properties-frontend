import React from "react";
import "../../ItemSummary.scss";
import CategoryIcon from '@mui/icons-material/Category';
import InfoBox from "../../infoBox/InfoBox";
import { useTheme } from "@mui/material";
import { tokens } from "../../../../theme";
import { useTranslation } from "react-i18next";


// Icons
const developerIcon = <CategoryIcon size={40} color="#fff" />;


const DeveloperSummary = ({ developers }) => {
  // Translation
  const { t } = useTranslation();
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <div className="item-summary">
      <h3
        className="mb-3"
        style={{
          color: colors.grey[500],
        }}>{t("dashboard.inventoryStats")}</h3>
      <div className="info-summary flex justify-center items-center">
        <InfoBox
          icon={developerIcon}
          title={t("dashboard.totalDevelopers")}
          count={developers.length}
          bgColor="card1"
        />
      </div>
    </div>
  );
};

export default DeveloperSummary;
