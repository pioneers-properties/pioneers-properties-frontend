import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../../../components/global-components/Loader";
import VideoForm from "../../../components/dashboard-components/video/videoForm/VideoForm";
import {
  createVideo,
  selectIsLoading,
} from "../../../redux/features/video/videoSlice";
import Header from "../../../components/dashboard-components/Header";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

const initialState = {
  name: "",
  category: "",
  description: "",
  tags: [],
  videoUrl: "",
};

const AddVideo = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [videoItem, setVideoItem] = useState(initialState);

  const isLoading = useSelector(selectIsLoading);
  const { t } = useTranslation();
  const { 
    name, 
    category, 
    description, 
    tags, 
    videoUrl 
  } = videoItem;

  // Handle input changes for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Handle tags as an array
    if (name === "tags") {
      setVideoItem((prevVideo) => ({
        ...prevVideo,
        [name]: value.split(/[,،]/).map((tag) => tag.trim()), // Convert comma-separated string to array
      }));
    } else {
      setVideoItem((prevVideo) => ({ ...prevVideo, [name]: value }));
    }
  };

  const generateKSKU = (category) => {
    const letter = category.slice(0, 3).toUpperCase();
    const number = Date.now();
    return `${letter}-${number}`;
  };

  const saveVideo = async (e) => {
    e.preventDefault();

    // Ensure tags are arrays
    const tagsArray = Array.isArray(tags) ? tags : tags.split(",").map((tag) => tag.trim());

    const formData = new FormData();
    formData.append("name", name);
    const skus = [generateKSKU(category)];
    formData.append("sku", JSON.stringify(skus));
    formData.append("category", category);
    formData.append("description", description);
    formData.append("tags", JSON.stringify(tagsArray)); // Append tags as an array
    formData.append("videoUrl", videoUrl);

    try {
      await dispatch(createVideo(formData));
      navigate("/dashboard-videos");
    } catch (error) {
      console.error("Error creating video:", error);
    }
  };

  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Header title={t("dashboard.addItem")} />
          <VideoForm
            videoItem={videoItem}
            handleInputChange={handleInputChange}
            saveVideo={saveVideo}
          />
        </>
      )}
    </Box>
  );
};

export default AddVideo;
