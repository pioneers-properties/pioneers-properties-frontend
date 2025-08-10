import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Box } from "@mui/material";
import VideoForm from "../../../components/dashboard-components/video/videoForm/VideoForm";
import {
  getVideo,
  updateVideo,
  selectVideo,
  selectIsLoading,
} from "../../../redux/features/video/videoSlice";
import Header from "../../../components/dashboard-components/Header";
import Loader from "../../../components/global-components/Loader";

const EditVideo = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const videoEdit = useSelector(selectVideo);
  const isLoading = useSelector(selectIsLoading);

  const [videoItem, setVideoItem] = useState({
    name: "",
    sku: "",
    category: "",
    description: "",
    tags: [],
    videoUrl: "",
  });

  useEffect(() => {
    dispatch(getVideo(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (videoEdit) {
      setVideoItem({
        name: videoEdit.name || "",
        sku: videoEdit.sku || "",
        category: videoEdit.category || "",
        description: videoEdit.description || "",
        tags: videoEdit.tags || [],
        videoUrl: videoEdit.videoUrl || null,
      });
    }
  }, [videoEdit]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Handle tags as arrays
    if (name === "tags") {
      setVideoItem((prevVideo) => ({
        ...prevVideo,
        [name]: value.split(/[,]/).map((tag) => tag.trim()), // Split tags by commas and trim whitespace
      }));
    } else {
      setVideoItem((prevVideo) => ({ ...prevVideo, [name]: value }));
    }
  };

  const saveVideo = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", videoItem.name);
    formData.append("sku", videoItem.sku);
    formData.append("category", videoItem.category);
    formData.append("description", videoItem.description);
    formData.append("tags", JSON.stringify(videoItem.tags)); // Convert tags array to JSON string
    if (videoItem.videoUrl) {
      formData.append("videoUrl", videoItem.videoUrl);
    }

    try {
      await dispatch(updateVideo({ id, formData }));
      navigate("/dashboard-videos");
    } catch (error) {
      console.error("Failed to update video:", error);
    }
  };

  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <Box id="editVideo">
          <Header title="Edit Video" />
          <VideoForm
            videoItem={videoItem}
            handleInputChange={handleInputChange}
            saveVideo={saveVideo}
          />
        </Box>
      )}
    </Box>
  );
};

export default EditVideo;
