import React, { useContext, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { 
  getVideo, 
  selectVideo, 
  selectIsLoading, 
  getRelatedVideos,
  likeItem,
  commentItem,
  replyItem,
  editComment,
  deleteComment,
  unlikeItem,
} from "../../../redux/features/video/videoSlice";
import VideoItem from "./VideoItem";
import ItemSpinner from "../../../components/global-components/ItemSpinner";
import { Context } from '../../../context/Context';

const Video = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { i18n } = useContext(Context);
    // Get the current language from i18n for the useEffect dependency
    const currentLanguage = i18n.language;
    const [video, setVideo] = useState(null);
    const relatedVideos = useSelector((state) => state.video.relatedVideos);
    const videoItem = useSelector(selectVideo);
    const isLoading = useSelector(selectIsLoading);
    
    // Fetch video data
    useEffect(() => {
        dispatch(getVideo(id));
    }, [dispatch, id, currentLanguage]);

    // Update video state and fetch related videos
    useEffect(() => {
      if (videoItem) {
          setVideo(videoItem);
          if (videoItem.category) {
              dispatch(getRelatedVideos({ category: videoItem.category, videoId: id }));
            //   console.log(`[PropertyList] useEffect triggered. Current language: ${currentLanguage}`);
          }
      }
    }, [videoItem, dispatch, id, currentLanguage]);

    // Show loader while fetching data
    if (isLoading || !video) {
        return (
            <Box className="flex justify-center items-center w-full">
                <ItemSpinner itemPath="/videos" relatedItems={relatedVideos} />
            </Box>
        );
    }
    return (
        <Box className='mt-3' id="video">
            <VideoItem 
                relatedItems={relatedVideos} 
                item={video} 
                likeItem={likeItem}
                commentItem={commentItem}
                replyItem={replyItem}
                editItemComment={editComment}
                deleteItemComment={deleteComment}
                unlikeItem={unlikeItem}
            />
        </Box>
    );
};

export default Video;