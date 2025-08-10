import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  FILTER_VIDEOS,
  selectFilteredVideos,
} from "../../../redux/features/video/filterSlice";
import {
  CALC_CATEGORY,
} from "../../../redux/features/video/videoSlice";
import VideosContainer from "../../../components/global-components/videos-container/VideosContainer";
import SectionContainer from "../../../components/global-components/SectionContainer/SectionContainer";
import { useContext } from "react";
import { Context } from "../../../context/Context";

const VideoContainer = () => {
  // Context 
  const { 
    videos, 
    search, 
    setSearch, 
    setCategoryState, 
    categoryState, 
    setVideosNumState 
  } = useContext(Context);

  const dispatch = useDispatch();

// calculate videos
useEffect(() => {
  dispatch(CALC_CATEGORY(videos));
}, [dispatch, videos]);

  useEffect(() => {
    dispatch(FILTER_VIDEOS({ videos, search }));
  }, [videos, search, dispatch]);

  return (
    <SectionContainer
      setNumState={setVideosNumState}
      setCategoryState={setCategoryState}
      categoryState={categoryState}
      children={<VideosContainer 
        items={videos} 
        itemPath="video" 
        />}
      items={videos}
      selectFilteredItems={selectFilteredVideos}
      search={search}
      setSearch={setSearch}
    />
  );
};

export default VideoContainer;