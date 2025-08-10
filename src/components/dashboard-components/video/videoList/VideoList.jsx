import React, { useEffect, useContext } from "react";
import { useDispatch } from "react-redux";
import {
  FILTER_VIDEOS,
  selectFilteredVideos,
} from "../../../../redux/features/video/filterSlice";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import {
  deleteVideo,
} from "../../../../redux/features/video/videoSlice";
import { useParams } from "react-router-dom";
import { getVideo } from "../../../../redux/features/video/videoSlice";
import TableItemsContainer from "./TableItemsContainer";
import { Box, useTheme } from "@mui/material";
import { tokens } from "../../../../theme";
import SectionContainer from "../../../global-components/SectionContainer/SectionContainer";
import { Context } from "../../../../context/Context";
import ItemsStates from "../../../global-components/ItemsStates";


const VideoList = ({
  videos,
  isLoggedIn,
  isError,
  message
}) => {
  // Context 
  const { 
    t,
    search, 
    setSearch, 
    setCategoryState, 
    categoryState, 
    setVideosNumState,
    videosNumState,
  } = useContext(Context);
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  // A hook to access the redux dispatch function
  const dispatch = useDispatch();
  // Use Params for id 
  const { id } = useParams();
  // Get video Depend On Login Status
  useEffect(() => {
    if (isLoggedIn === true) {
      dispatch(getVideo(id));
    }

    if (isError) {
      console.log(message);
    }
  }, [isLoggedIn, isError, message, dispatch]);


  // video Deleting Function
  const delVideo = async (id) => {
    console.log(id);
    await dispatch(deleteVideo(id));
  };

  // Confirm of video Deleting Function
  const confirmDelete = (id) => {
    confirmAlert({
      title: "Delete video",
      message: "Are you sure you want to delete this video.",
      buttons: [
        {
          label: "Delete",
          onClick: () => delVideo(id),
        },
        {
          label: "Cancel",
          // onClick: () => alert('Click No')
        },
      ],
    });
  };

  // videos Filtering Side Effect
  useEffect(() => {
    dispatch(FILTER_VIDEOS({ videos, search }));
  }, [videos, search, dispatch]);

  return (
    <Box className="video-list dashboard-items-list">
      <hr />
      <div className="w-full flex flex-col justify-between items-center">
        <div className="flex flex-col justify-between my-3">
          <h3 style={{
            color: colors.grey[500],
          }}>
            {t("dashboard.inventoryItems")}
          </h3>
        </div>
          <SectionContainer
            setNumState={setVideosNumState}
            setCategoryState={setCategoryState}
            categoryState={categoryState}
            children={<TableItemsContainer 
              videos={videos} 
              confirmDelete={confirmDelete}  
              ItemsStatesBar={<ItemsStates 
                categoryState={categoryState} 
                numState={videosNumState} />}
              />}
            items={videos}
            selectFilteredItems={selectFilteredVideos}
            search={search}
            setSearch={setSearch}
          />
      </div>
    </Box>
  );
};

export default VideoList;