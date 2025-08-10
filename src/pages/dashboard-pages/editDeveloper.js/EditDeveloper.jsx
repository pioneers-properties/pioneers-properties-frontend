import React, { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Box } from "@mui/material";
import DeveloperForm from "../../../components/dashboard-components/developer/developerForm/DeveloperForm";
import {
  getDeveloper,
  selectDeveloper,
  updateDeveloper,
  selectIsLoading,
} from "../../../redux/features/developer/developerSlice";
import Header from "../../../components/dashboard-components/Header";
import Loader from "../../../components/global-components/Loader";
import { Context } from "../../../context/Context";

const EditDeveloper = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const developerEdit = useSelector(selectDeveloper);
  const isLoading = useSelector(selectIsLoading);

  const [developer, setDeveloper] = useState({
    developerName: "",
    description: "",
    image: null,
  });

  const { 
    itemImage,
    setItemImage,
    itemImagePreview,
    setItemImagePreview,
  } = useContext(Context);

  // Fetch developer details on component mount
  useEffect(() => {
    dispatch(getDeveloper(id));
  }, [dispatch, id]);

  // Populate developer state when developerEdit is updated
  useEffect(() => {
    if (developerEdit) {
      setDeveloper({
        developerName: developerEdit.developerName || "",
        description: developerEdit.description || "",
        image: developerEdit.image || null,
      });
      setItemImagePreview(developerEdit.image ? developerEdit.image.filePath : null);
    }
  }, [developerEdit, setItemImagePreview]);

  // Handle input changes for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDeveloper((prevDeveloper) => ({ ...prevDeveloper, [name]: value }));
  };

  // Handle image file selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setItemImage(file);
      setItemImagePreview(URL.createObjectURL(file));
    } else {
      console.error("No image file selected");
    }
  };

  // Save developer to the database
  const saveDeveloper = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("developerName", developer.developerName);
    formData.append("description", developer.description);

    if (itemImage) {
      formData.append("image", itemImage);
    }
    try {
      await dispatch(updateDeveloper(formData));
      navigate("/developers-dashboard");
      setDeveloper("");
      setItemImage(null);
    } catch (error) {
      console.error("Failed to update developer:", error);
    }
  };

  // Cleanup image preview URL on component unmount
  useEffect(() => {
    return () => {
      if (itemImagePreview) {
        URL.revokeObjectURL(itemImagePreview);
      }
    };
  }, [itemImagePreview]);

  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <Box id="EditDeveloper">
          <Header title="Edit Developer" />
          <DeveloperForm
            developer={developer}
            developerImage={itemImage}
            imagePreview={itemImagePreview}
            handleInputChange={handleInputChange}
            handleImageChange={handleImageChange}
            saveDeveloper={saveDeveloper}
          />
        </Box>
      )}
    </Box>
  );
};

export default EditDeveloper;
