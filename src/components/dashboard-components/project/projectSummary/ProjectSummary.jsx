import React, { useEffect } from "react";
import "../../ItemSummary.scss";
import CategoryIcon from '@mui/icons-material/Category';
import { BiCategory } from "react-icons/bi";
import InfoBox from "../../infoBox/InfoBox";
import { useDispatch, useSelector } from "react-redux";
import {
  CALC_PROJECTTYPE,
  selectProjectType,
} from "../../../../redux/features/project/projectSlice";
import { useTheme } from "@mui/material";
import { tokens } from "../../../../theme";
import { useTranslation } from "react-i18next";


// Icons
const projectIcon = <CategoryIcon size={40} color="#fff" />;
const projectTypeIcon = <BiCategory size={40} color="#fff" />;


const ProjectSummary = ({ projects }) => {
  // Translation
  const { t } = useTranslation();
  // A hook to access the redux dispatch function.
  const dispatch = useDispatch();
  // A hook to access the redux store's state.
  const itemType = useSelector(selectProjectType);

  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Calculating projects
  useEffect(() => {
    dispatch(CALC_PROJECTTYPE(projects));
  }, [dispatch, projects]);

  return (
    <div className="item-summary">
      <h3
        className="mb-3"
        style={{
          color: colors.grey[500],
        }}>{t("dashboard.inventoryStats")}</h3>
      <div className="info-summary flex justify-center items-center">
        <InfoBox
          icon={projectIcon}
          title={t("dashboard.totalProjects")}
          count={projects.length}
          bgColor="card1"
        />
        <InfoBox
          icon={projectTypeIcon}
          title={t("dashboard.allProjectsTypes")}
          count={itemType.length}
          bgColor="card4"
        />
      </div>
    </div>
  );
};

export default ProjectSummary;
