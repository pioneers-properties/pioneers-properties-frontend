import React, { useEffect } from "react";
import "../../ItemSummary.scss";
import CategoryIcon from '@mui/icons-material/Category';
import { BiCategory } from "react-icons/bi";
import InfoBox from "../../infoBox/InfoBox";
import { useDispatch, useSelector } from "react-redux";
import {
  CALC_CATEGORY,
  selectCategory,
} from "../../../../redux/features/video/videoSlice";
import { useTheme } from "@mui/material";
import { tokens } from "../../../../theme";
import { useTranslation } from "react-i18next";


// Icons
const videoIcon = <CategoryIcon size={40} color="#fff" />;
const categoryIcon = <BiCategory size={40} color="#fff" />;


const VideoSummary = ({ videos }) => {
  // Translation
  const { t } = useTranslation();
  // A hook to access the redux dispatch function.
  const dispatch = useDispatch();
  // A hook to access the redux store's state.
  const category = useSelector(selectCategory);

  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Calculating videos
  useEffect(() => {
    dispatch(CALC_CATEGORY(videos));
  }, [dispatch, videos]);

  return (
    <div className="item-summary">
      <h3
        className="mb-3"
        style={{
          color: colors.grey[500],
        }}>{t("dashboard.inventoryStats")}</h3>
      <div className="info-summary flex justify-center items-center">
        <InfoBox
          icon={videoIcon}
          title={t("dashboard.totalItems")}
          count={videos.length}
          bgColor="card1"
        />
        <InfoBox
          icon={categoryIcon}
          title={t("dashboard.allCategories")}
          count={category.length}
          bgColor="card4"
        />
      </div>
    </div>
  );
};

export default VideoSummary;
