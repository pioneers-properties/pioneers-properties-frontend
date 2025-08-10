import React, { useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../../../components/global-components/Loader";
import DeveloperForm from "../../../components/dashboard-components/developer/developerForm/DeveloperForm";
import {
  selectIsLoading,
  createDeveloper,
} from "../../../redux/features/developer/developerSlice";
import Header from "../../../components/dashboard-components/Header";
import { Box } from "@mui/material";
import { Context } from "../../../context/Context";

const initialState = {
  developerName: "",
  description: "",
};

const AddDeveloper = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [developer, setDeveloper] = useState(initialState);

  const {
    user,
    itemImage,
    setItemImage,
    itemImagePreview,
    setItemImagePreview,
  } = useContext(Context);

  const isLoading = useSelector(selectIsLoading);
  const {
    developerName,
    description,
  } = developer;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDeveloper((prevDeveloper) => ({ ...prevDeveloper, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setItemImage(file);
      setItemImagePreview(URL.createObjectURL(file));
    } else {
      console.error("No image file selected");
    }
  };

  const saveDeveloper = async (e) => {
    e.preventDefault();
    console.log("saveDeveloper called");

    if (!user) {
      alert("You must be logged in to add a developer.");
      return;
    }
    const formData = new FormData();
    formData.append("developerName", developerName);
    formData.append("description", description);

    if (itemImage) formData.append("image", itemImage);

    try {
      await dispatch(createDeveloper(formData));
      navigate("/developers-dashboard");
      setDeveloper(initialState);
      setItemImage(null);
    } catch (error) {
      console.error("Error creating developer:", error);
    }
  };

  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Header title="Add Developer" />
          <DeveloperForm
            developer={developer}
            imagePreview={itemImagePreview}
            handleInputChange={handleInputChange}
            handleImageChange={handleImageChange}
            saveDeveloper={saveDeveloper}
          />
        </>
      )}
    </Box>
  );
};

export default AddDeveloper;
