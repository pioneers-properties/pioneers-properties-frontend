import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box } from "@mui/material";
import Header from "../../../components/dashboard-components/Header";
import VideoSummary from "../../../components/dashboard-components/video/videoSummary/VideoSummary";
import useRedirectLoggedOutUser from "../../../customHook/useRedirectLoggedOutUser";
import { selectIsLoggedIn } from "../../../redux/features/auth/authSlice";
import { CALC_CATEGORY, getVideos } from "../../../redux/features/video/videoSlice";
import Loader from "../../../components/global-components/Loader";
import { useTranslation } from "react-i18next";
import VideoCharts from "../../../components/dashboard-components/video/video-charts/VideoCharts";
import VideoList from "../../../components/dashboard-components/video/videoList/VideoList";
import i18n from "../../../translation/i18n";

const VideosDashboard = () => {
  useRedirectLoggedOutUser("/");
  const dispatch = useDispatch();
  // Translation
  const { t } = useTranslation();
  const isLoggedIn = useSelector(selectIsLoggedIn);
    // Get the current language from i18n for the useEffect dependency
  const currentLanguage = i18n.language;
  const { videos, isLoading, isError, message } = useSelector(
    (state) => state.video
  );

    // calculate videos
    useEffect(() => {
      dispatch(CALC_CATEGORY(videos));
    }, [dispatch, videos]);

  useEffect(() => {
    if (isLoggedIn === true) {
      dispatch(getVideos());
    }

    if (isError) {
      console.log(message);
    }
  }, [isLoggedIn, isError, message, dispatch, currentLanguage]);

  return (
    <Box className="w-full" p="20px">
      {isLoading && <Loader />}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title={t("dashboard.dashboard.title")} subtitle={t("dashboard.dashboard.subtitle")} />
      </Box>
      <VideoSummary videos={videos} />
      <VideoCharts videos={videos} />
      <VideoList videos={videos} />
    </Box>
  );
};

export default VideosDashboard;
