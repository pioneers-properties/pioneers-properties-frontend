import React, { useCallback, useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../../../components/global-components/Loader";
import ProjectForm from "../../../components/dashboard-components/project/projectForm/ProjectForm";
import {
  sendProjectVerificationEmail,
  selectIsLoading,
  createProject,
} from "../../../redux/features/project/projectSlice";
import Header from "../../../components/dashboard-components/Header";
import { Box } from "@mui/material";
import { Context } from "../../../context/Context";

const initialState = {
  name: "",
  description: "",
  itemTypes: [],
  developerName: "",
  units: [],
  projectOption: "",
  price: "",
  liveDemo: "",
  hasShow: false,
  isFeatured: false,
  isOffPlan: false,
  status: "",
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
  lang: "",
};

const AddProject = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [project, setProject] = useState(initialState);

  const {
    user,
    itemImage,
    setItemImage,
    itemImagePreview,
    setItemImagePreview,
    setFloorPlanImageState,
    itemFloorPlanProjectImage, 
    setItemFloorPlanProjectImage,
    floorPlanPreviews,
    setFloorPlanPreviews,
    itemSlideImages,
    setItemSlideImages,
    itemThreeDImages,
    setItemThreeDImages,
    imagePreviews,
    setImagePreviews,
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
    description,
    developerName,
    itemTypes,
    projectOption,
    price,
    liveDemo,
    hasShow,
    isFeatured,
    isOffPlan,
    status,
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
  } = project;

  const handleInputChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    if (name === "tags") {
      setProject((prev) => ({
        ...prev,
        tags: value.split(/,/).map((tag) => tag.trim()),
      }));
    } else {
      setProject((prev) => ({ ...prev, [name]: val }));
    }
  }, []);


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setItemImage(file);
      setItemImagePreview(URL.createObjectURL(file));
    } else {
      console.error("No image file selected");
    }
  };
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

  const handleUnitTypeChange = useCallback((unitValue, unitLabel) => {
    setProject((prev) => {
      const existingUnits = prev.units || [];
      const unitExists = existingUnits.some(unit => unit.type === unitValue);
      const newUnits = unitExists
        ? existingUnits.filter(unit => unit.type !== unitValue)
        : [...existingUnits, { type: unitValue, label: unitLabel, beds: '', baths: '', cars: '', floorPlanImage: null, floorPlanPreview: '' }];

      const newItemTypes = newUnits.map(u => u.type);
      return { ...prev, units: newUnits, itemTypes: newItemTypes };
    });
  }, []);

  const handleUnitChange = useCallback((index, e) => {
    const { name, value } = e.target;
    setProject(prev => {
      const newUnits = [...prev.units];
      newUnits[index] = { ...newUnits[index], [name]: value };
      return { ...prev, units: newUnits };
    });
  }, []);

  const handleUnitFileChange = useCallback((index, e) => {
    const file = e.target.files[0];
    if (file) {
      setProject(prev => {
        const newUnits = [...prev.units];
        newUnits[index] = {
          ...newUnits[index],
          floorPlanImage: file,
        };
        return { ...prev, units: newUnits };
      });

      setItemFloorPlanProjectImage(
        (prev) => {
          const newPreviews = Array.isArray(prev) ? [...prev] : [];
          newPreviews[index] = file;
          return newPreviews;
        }
      );
  
      setFloorPlanPreviews(
        (prev) => {
          const newPreviews = Array.isArray(prev) ? [...prev] : [];
          newPreviews[index] = URL.createObjectURL(file);
          return newPreviews;
        }
      );
    }
  }, [ setFloorPlanPreviews, setItemFloorPlanProjectImage, setProject ]);


  // This helper function is correct for a single item.
  // A safety check is added to handle any unexpected values.
  const generateSKU = (category) => {
    const categoryStr = String(category || '');
    const letter = categoryStr.slice(0, 3).toUpperCase();
    const number = Date.now();
    return `${letter}-${number}`;
  };


  const saveProject = async (e) => {
    e.preventDefault();
    console.log("saveProject called");

    if (!user) {
      alert("You must be logged in to add a project.");
      return;
    }

    const tagsArray = Array.isArray(tags) ? tags : (tags ? tags.split(",").map((tag) => tag.trim()) : []);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("developerName", developerName);
    formData.append("itemTypes", JSON.stringify(itemTypes));

    // ✅ 3. Handle the 'units' array: separate metadata from files.
    const unitsMetadata = project.units.map(unit => ({
      type: unit.type,
      label: unit.label,
      beds: unit.beds,
      baths: unit.baths,
      cars: unit.cars,
      size: unit.size,
    }));
    
    formData.append("units", JSON.stringify(unitsMetadata));

    // Append new floor plan files (if any)
    project.units.forEach((unit, index) => {
      if (itemFloorPlanProjectImage && itemFloorPlanProjectImage[index] instanceof File) {
        formData.append(`unitFloorPlan_${index}`, itemFloorPlanProjectImage[index]);
      }
      else if (unit.floorPlanImage && !(unit.floorPlanImage instanceof File)) {
        formData.append(`unitFloorPlan_${index}`, unit.floorPlanImage.filePath);
      }
    });
    formData.append("projectOption", projectOption);
    formData.append("price", price);
    formData.append("liveDemo", liveDemo);
    formData.append("hasShow", hasShow);
    formData.append("isFeatured", isFeatured);
    formData.append("isOffPlan", isOffPlan);
    formData.append("status", status);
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

    // ✅ FIX: Use the .map() method to call generateSKU for each item in the array.
    const skus = itemTypes.map(type => generateSKU(type));

    // Now, append the new array of SKUs to your FormData.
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
        const result = await dispatch(createProject(formData));
        if (createProject.fulfilled.match(result)) {
          navigate("/projects-dashboard");
          setProject(initialState);
          setDocumentPreview(null);
          setFloorPlanImageState(null);
          setItemSlideImages([]);
          setThreeDImagePreviews([]);
          setItemImage(null);
          setItemVideo(null);
          setDocumentFile(null);
          setFloorPlanPreviews(null);
          setVideoPreview(null);
          setImagePreviews(null);
        } else {
          throw new Error(result.error?.message || "Failed to create project.");
        }
      } else if (user && (user.role === "seller" || user.role === "agent")) {
        const emailResponse = await dispatch(sendProjectVerificationEmail(formData));
        if (emailResponse.error) {
          const backendMsg = emailResponse.payload || emailResponse.error.message || "Failed to send verification email.";
          throw new Error(backendMsg);
        }
        navigate("/user-projects");
        setProject(initialState);
        setDocumentPreview(null);
        setFloorPlanImageState(null);
        setItemSlideImages([]);
        setThreeDImagePreviews([]);
        setItemImage(null);
        setItemVideo(null);
        setDocumentFile(null);
        setFloorPlanPreviews(null);
        setVideoPreview(null);
        setImagePreviews(null);
      } else {
        alert("You do not have permission to add a project.");
      }
    } catch (error) {
      console.error("Error creating project:", error);
      alert("Error creating project: " + error.message);
    }
  };

  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Header title="Add Project" />
          <ProjectForm
            project={project}
            imagePreview={itemImagePreview}
            imagePreviews={imagePreviews}
            threeDImagePreviews={threeDImagePreviews}
            floorPlanPreviews={floorPlanPreviews}
            videoPreview={videoPreview}
            documentPreview={documentPreview}
            documentFile={documentFile}
            handleInputChange={handleInputChange}
            handleImageChange={handleImageChange}
            handleVideoChange={handleVideoChange}
            handleImagesChange={handleImagesChange}
            handleDocumentChange={handleDocumentChange}
            handleUnitTypeChange={handleUnitTypeChange}
            onUnitFileChange={handleUnitFileChange}
            onUnitInputChange={handleUnitChange}
            handleThreeDImagesChange={handleThreeDImagesChange}
            saveProject={saveProject}
          />
        </>
      )}
    </Box>
  );
};

export default AddProject;
