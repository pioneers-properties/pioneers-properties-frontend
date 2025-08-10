import React, { useCallback, useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../../../components/global-components/Loader";
import PropertyForm from "../../../components/dashboard-components/property/propertyForm/PropertyForm";
import {
  sendPropertyVerificationEmail,
  selectIsLoading,
  createProperty,
} from "../../../redux/features/property/propertySlice";
import Header from "../../../components/dashboard-components/Header";
import { Box } from "@mui/material";
import { Context } from "../../../context/Context";

const initialState = {
  name: "",
  projectName: "",
  developerName: "",
  description: "",
  itemType: "",
  propertyOption: "",
  price: "",
  liveDemo: "",
  hasShow: false,
  isFeatured: false,
  isOffPlan: false,
  status: "",
  beds: "",
  baths: "",
  cars: "",
  area: "",
  keyFeatures: "",
  locationFeatures: "",
  paymentPlan: "",
  downPayment: "",
  duringConstruction: "",
  onHandover: "",
  features: [],
  listingDate: "",
  videoUrl: "",
  tags: [],
  floorPlans: [],
  floorPlansTypes: [],
};

const AddProperty = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [property, setProperty] = useState(initialState);

  const {
    user,
    itemImage,
    setItemImage,
    itemImagePreview,
    setItemImagePreview,
    setFloorPlanImageState,
    floorPlanPreviewsProperty,
    setFloorPlanPreviewsProperty,
    itemFloorPlanPropertyImage,
    setItemFloorPlanPropertyImage,
    itemSlideImages,
    setItemSlideImages,
    imagePreviews,
    setImagePreviews,
    itemThreeDImages,
    setItemThreeDImages,
    threeDImagePreviews,
    setThreeDImagePreviews,
    itemVideo,
    setItemVideo,
    videoPreview,
    setVideoPreview,
    documentFile,
    setDocumentFile,
    documentPreview,
    setDocumentPreview,
  } = useContext(Context);

  const isLoading = useSelector(selectIsLoading);
  const {
    name,
    projectName,
    developerName,
    description,
    itemType,
    floorPlansTypes,
    propertyOption,
    price,
    liveDemo,
    hasShow,
    isFeatured,
    isOffPlan,
    status,
    beds,
    baths,
    cars,
    area,
    listingDate,
    tags,
    keyFeatures,
    locationFeatures,
    paymentPlan,
    downPayment,
    duringConstruction,
    onHandover,
    features,
    videoUrl,
  } = property;

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "tags") {
      setProperty((prevProperty) => ({
        ...prevProperty,
        [name]: value.split(/[,]/).map((tag) => tag.trim()),
      }));
    } else {
      setProperty((prevProperty) => ({ ...prevProperty, [name]: value }));
    }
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

  const handleFloorPlanTypeChange = useCallback((floorPlanValue, floorPlanLabel) => {
    setProperty((prev) => {
      const existingFloorPlans = prev.floorPlans || [];
      const floorPlanExists = existingFloorPlans.some(floorPlan => floorPlan.type === floorPlanValue);
      const newFloorPlans = floorPlanExists
        ? existingFloorPlans.filter(floorPlan => floorPlan.type !== floorPlanValue)
        : [...existingFloorPlans, { type: floorPlanValue, label: floorPlanLabel, floorPlanImage: null, floorPlanPreview: '' }];

      const newItemTypes = newFloorPlans.map(u => u.type);
      return { ...prev, floorPlans: newFloorPlans, floorPlansTypes: newItemTypes };
    });
  }, []);

  const handleFloorPlansChange = useCallback((index, e) => {
    const { name, value } = e.target;
    setProperty(prev => {
      const newFloorPlans = [...prev.floorPlans];
      newFloorPlans[index] = { ...newFloorPlans[index], [name]: value };
      return { ...prev, floorPlans: newFloorPlans };
    });
  }, []);
  
  const handleFloorPlanFileChange = useCallback((index, e) => {
    const file = e.target.files[0];
    if (file) {
      setProperty(prev => {
        const newFloorPlans = [...prev.floorPlans];
        newFloorPlans[index] = {
          ...newFloorPlans[index],
          floorPlanImage: file,
        };
        return { ...prev, floorPlans: newFloorPlans };
      });

      setItemFloorPlanPropertyImage(
        (prev) => {
          const newPreviews = Array.isArray(prev) ? [...prev] : [];
          newPreviews[index] = file;
          return newPreviews;
        }
      );
  
      setFloorPlanPreviewsProperty(
        (prev) => {
          const newPreviews = Array.isArray(prev) ? [...prev] : [];
          newPreviews[index] = URL.createObjectURL(file);
          return newPreviews;
        }
      );
    }
  }, [setProperty, setItemFloorPlanPropertyImage, setFloorPlanPreviewsProperty]);

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setItemSlideImages(files);
      const previews = files.map((file) => URL.createObjectURL(file));
      setImagePreviews(previews);
    } else {
      console.error("No image files selected");
    }
  };

  const handleThreeDImagesChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setItemThreeDImages(files);
      const previews = files.map((file) => URL.createObjectURL(file));
      setThreeDImagePreviews(previews);
    } else {
      console.error("No image files selected");
    }
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setItemVideo(file);
      setVideoPreview(URL.createObjectURL(file));
    } else {
      console.error("No video file selected");
    }
  };

  const generateSKU = (category) => {
    const letter = category.slice(0, 3).toUpperCase();
    const number = Date.now();
    return `${letter}-${number}`;
  };

  const handleDocumentChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ["application/pdf", "image/jpeg", "image/png", "image/gif"];
      if (!validTypes.includes(file.type)) {
        alert("Please upload a valid PDF or image file.");
        setDocumentFile(null);
        setDocumentPreview(null);
        return;
      }
      
      setDocumentFile(file);
      if (file.type.startsWith("image/")) {
        setDocumentPreview(URL.createObjectURL(file));
      } else {
        setDocumentPreview(null); // No preview for PDFs
      }
    } else {
      setDocumentFile(null);
      setDocumentPreview(null);
    }
  };

  const saveProperty = async (e) => {
    e.preventDefault();
    console.log("saveProperty called");

    if (!user) {
      alert("You must be logged in to add a property.");
      return;
    }

    const tagsArray = Array.isArray(tags) ? tags : (tags ? tags.split("," || "、").map((tag) => tag.trim()) : []);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("developerName", developerName);
    formData.append("projectName", projectName);
    formData.append("description", description);
    formData.append("itemType", itemType);
    formData.append("floorPlansTypes", JSON.stringify(floorPlansTypes));
    formData.append("propertyOption", propertyOption);
    formData.append("price", price);
    formData.append("liveDemo", liveDemo);
    formData.append("hasShow", hasShow);
    formData.append("isFeatured", isFeatured);
    formData.append("isOffPlan", isOffPlan);
    formData.append("status", status);
    formData.append("beds", beds);
    formData.append("baths", baths);
    formData.append("cars", cars);
    formData.append("area", area);
    formData.append("listingDate", listingDate);
    formData.append("paymentPlan", paymentPlan);
    formData.append("downPayment", downPayment);
    formData.append("duringConstruction", duringConstruction);
    formData.append("onHandover", onHandover);
    formData.append("keyFeatures", keyFeatures);
    formData.append("locationFeatures", locationFeatures);
    formData.append("features", JSON.stringify(features));
    formData.append("videoUrl", videoUrl);
    formData.append("tags", JSON.stringify(tagsArray));

    // ✅ 3. Handle the 'floorPlans' array: separate metadata from files.
    const floorPlansMetadata = property.floorPlans.map(u => ({
      type: u.type,
      label: u.label,
      size: u.size,
      price: u.price,
    }));
    formData.append("floorPlans", JSON.stringify(floorPlansMetadata));

    // Append new floor plan files (if any)
    property.floorPlans.forEach((floorPlan, index) => {
      if (itemFloorPlanPropertyImage && itemFloorPlanPropertyImage[index] instanceof File) {
        formData.append(`floorPlan_${index}`, itemFloorPlanPropertyImage[index]);
      }
      else if (floorPlan.floorPlanImage && !(floorPlan.floorPlanImage instanceof File)) {
        formData.append(`floorPlan_${index}`, floorPlan.floorPlanImage.filePath);
      }
    });

    const skus = [generateSKU(itemType), generateSKU(itemType)];
    formData.append("sku", JSON.stringify(skus));

    if (itemImage) formData.append("image", itemImage);
    if (itemVideo) formData.append("video", itemVideo);
    if (documentFile) formData.append("document", documentFile);

    if (itemSlideImages.length > 0) {
      itemSlideImages.forEach((image) => {
        formData.append("itemSlideImages", image);
      });
    }

    if (itemThreeDImages.length > 0) {
      itemThreeDImages.forEach((image) => {
        formData.append("itemThreeDImages", image);
      });
    }


    try {
      if (user && (user.role === "admin" || user.role === "superadmin" || user.role === "author")) {
        const result = await dispatch(createProperty(formData));
        if (createProperty.fulfilled.match(result)) {
          navigate("/properties-dashboard");
          setProperty(initialState);
          setDocumentPreview(null);
          setFloorPlanImageState(null);
          setItemSlideImages([]);
          setThreeDImagePreviews([]);
          setItemImage(null);
          setItemVideo(null);
          setDocumentFile(null);
          setVideoPreview(null);
          setImagePreviews(null);
        } else {
          throw new Error(result.error?.message || "Failed to create property.");
        }
      } else if (user && (user.role === "seller" || user.role === "agent")) {
        const emailResponse = await dispatch(sendPropertyVerificationEmail(formData));
        if (emailResponse.error) {
          const backendMsg = emailResponse.payload || emailResponse.error.message || "Failed to send verification email.";
          throw new Error(backendMsg);
        }
        navigate("/user-properties");
        setProperty(initialState);
        setDocumentPreview(null);
        setFloorPlanImageState(null);
        setItemSlideImages([]);
        setThreeDImagePreviews([]);
        setFloorPlanPreviewsProperty(null);
        setItemImage(null);
        setItemVideo(null);
        setDocumentFile(null);
        setVideoPreview(null);
        setImagePreviews(null);
      } else {
        alert("You do not have permission to add a property.");
      }
    } catch (error) {
      console.error("Error creating property:", error);
      alert("Error creating property: " + error.message);
    }
  };

  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Header title="Add Property" />
          <PropertyForm
            property={property}
            imagePreview={itemImagePreview}
            imagePreviews={imagePreviews}
            threeDImagePreviews={threeDImagePreviews}
            floorPlanPreviewsProperty={floorPlanPreviewsProperty}
            videoPreview={videoPreview}
            documentPreview={documentPreview}
            documentFile={documentFile}
            handleInputChange={handleInputChange}
            handleImageChange={handleImageChange}
            handleFloorPlanTypeChange={handleFloorPlanTypeChange}
            handleFloorPlanFileChange={handleFloorPlanFileChange}
            handleFloorPlansChange={handleFloorPlansChange}
            handleVideoChange={handleVideoChange}
            handleImagesChange={handleImagesChange}
            handleDocumentChange={handleDocumentChange}
            handleThreeDImagesChange={handleThreeDImagesChange}
            saveProperty={saveProperty}
          />
        </>
      )}
    </Box>
  );
};

export default AddProperty;
