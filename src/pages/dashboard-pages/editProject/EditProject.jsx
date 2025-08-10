import React, { useCallback, useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Box } from "@mui/material";
import ProjectForm from "../../../components/dashboard-components/project/projectForm/ProjectForm";
import {
  getProject,
  selectProject,
  updateProject,
  selectIsLoading,
} from "../../../redux/features/project/projectSlice";
import Header from "../../../components/dashboard-components/Header";
import Loader from "../../../components/global-components/Loader";
import { Context } from "../../../context/Context";

const EditProject = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const projectEdit = useSelector(selectProject);
  const isLoading = useSelector(selectIsLoading);

  const [project, setProject] = useState({
    name: "",
    description: "",
    developerName: "",
    itemTypes: [],
    units: [],
    projectOption: "",
    price: "",
    liveDemo: "",
    hasShow: false,
    isFeatured: false,
    isOffPlan: false,
    status: "",
    area: "",
    listingDate: "",
    keyFeatures: "",
    locationFeatures: "",
    paymentPlan: "",
    downPayment: "",
    duringConstruction: "",
    onHandover: "",
    features: [],
    tags: [],
    image: null,
    video: null,
    videoUrl: null,
    itemSlideImages: [],
    itemThreeDImages: [],
  });

  const { 
    user,
    itemImage,
    setItemImage,
    itemImagePreview,
    setItemImagePreview,
    floorPlanPreviews,
    setFloorPlanPreviews,
    itemFloorPlanProjectImage, 
    setItemFloorPlanProjectImage,
    itemSlideImages,
    setItemSlideImages,
    itemThreeDImages,
    setItemThreeDImages,
    threeDImagePreviews,
    setThreeDImagePreviews,
    imagePreviews,
    setImagePreviews,
    itemVideo,
    setItemVideo,
    videoPreview,
    setVideoPreview,
    documentFile,
    setDocumentFile,
    documentPreview,
    setDocumentPreview,
  } = useContext(Context);

  // Fetch project details on component mount
  useEffect(() => {
    dispatch(getProject(id));
  }, [dispatch, id]);

  // Populate project state when projectEdit is updated
  useEffect(() => {
    if (projectEdit) {
      setProject({
        name: projectEdit.name || "",
        description: projectEdit.description || "",
        developerName: projectEdit.developerName || "",
        itemTypes: projectEdit.itemTypes || [],
        units: projectEdit.units?.map(unit => ({
        ...unit,
        floorPlanImage: unit.floorPlanImage || null
      })) || [],
        projectOption: projectEdit.projectOption || "",
        price: projectEdit.price || "",
        liveDemo: projectEdit.liveDemo || "",
        hasShow: projectEdit.hasShow || false,
        isFeatured: projectEdit.isFeatured || false,
        isOffPlan: projectEdit.isOffPlan || false,
        status: projectEdit.status || "",
        area: projectEdit.area || "",
        listingDate: projectEdit.listingDate || "",
        keyFeatures: projectEdit.keyFeatures || "",
        locationFeatures: projectEdit.locationFeatures || "",
        paymentPlan: projectEdit.paymentPlan || "",
        downPayment: projectEdit.downPayment || "",
        duringConstruction: projectEdit.duringConstruction || "",
        onHandover: projectEdit.onHandover || "",
        features: projectEdit.features || [],
        tags: projectEdit.tags || [],
        image: projectEdit.image || null,
        video: projectEdit.video || null,
        videoUrl: projectEdit.videoUrl || null,
        itemSlideImages: projectEdit.itemSlideImages || [],
        itemThreeDImages: projectEdit.itemThreeDImages || [],
        document: projectEdit.document || null,
      });
      setItemImagePreview(projectEdit.image ? projectEdit.image.filePath : null);
      setImagePreviews((projectEdit.itemSlideImages || []).map(img => img.filePath));
      setThreeDImagePreviews((projectEdit.itemThreeDImages || []).map(img => img.filePath));
      setVideoPreview(projectEdit.video ? projectEdit.video.filePath : null);
      setFloorPlanPreviews((projectEdit.units || [])?.map(unit => 
          unit.floorPlanImage?.filePath || null
        ) || []
      );
      // Set preview if document is an image
      if (projectEdit.document && projectEdit.document.fileType && projectEdit.document.fileType.startsWith('image/')) {
        setDocumentPreview(projectEdit.document.filePath);
      } else {
        setDocumentPreview(null);
      }
    }
  }, [projectEdit, setItemImagePreview, setImagePreviews, setThreeDImagePreviews, setFloorPlanPreviews, setVideoPreview, setDocumentPreview]);

  const handleInputChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;

    if (name === "tags") {
      setProject((prev) => ({ ...prev, tags: value.split(/,/).map((tag) => tag.trim()) }));
    } else {
      setProject((prev) => ({ ...prev, [name]: val }));
    }
  }, []);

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

  // Handle multiple image uploads (additional project images)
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

  // Handle video file selection
  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setItemVideo(file);
      setVideoPreview(URL.createObjectURL(file));
    } else {
      console.error("No video file selected");
    }
  };

  // Handle document file selection
  const handleDocumentChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setDocumentFile(file);
      if (file.type.startsWith("image/")) {
        setDocumentPreview(URL.createObjectURL(file));
      } else {
        setDocumentPreview(null);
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


   

  // Save project to the database
  const saveProject = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", project.name);
    formData.append("description", project.description);
    formData.append("developerName", project.developerName);
    formData.append("itemTypes", JSON.stringify(project.itemTypes));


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
    formData.append("projectOption", project.projectOption);
    formData.append("price", project.price);
    formData.append("liveDemo", project.liveDemo);
    formData.append("hasShow", project.hasShow);
    formData.append("isFeatured", project.isFeatured);
    formData.append("isOffPlan", project.isOffPlan);
    formData.append("status", project.status);
    formData.append("area", project.area);
    formData.append("listingDate", project.listingDate);
    formData.append("keyFeatures", project.keyFeatures);
    formData.append("locationFeatures", project.locationFeatures);
    formData.append("paymentPlan", project.paymentPlan);
    formData.append("downPayment", project.downPayment);
    formData.append("duringConstruction", project.duringConstruction);
    formData.append("onHandover", project.onHandover);
    formData.append("features", JSON.stringify(project.features));
    formData.append("tags", JSON.stringify(project.tags));


    if (itemImage) {
      formData.append("image", itemImage);
    }
    if (itemVideo) {
      formData.append("video", itemVideo);
    }
    if (project.videoUrl) {
      formData.append("videoUrl", project.videoUrl);
    }
    // Only append itemSlideImages if new images are selected
    if (itemSlideImages.length > 0) {
      itemSlideImages.forEach((image) => {
        formData.append("itemSlideImages", image);
      });
    }
    // Only append itemThreeDImages if new images are selected
    if (itemThreeDImages.length > 0) {
      itemThreeDImages.forEach((image) => {
        formData.append("itemThreeDImages", image);
      });
    }
    if (documentFile) formData.append("document", documentFile);

    try {
      const result = await dispatch(updateProject({ id, formData }));
      if (updateProject.fulfilled.match(result)) {
        if (
          user &&
          (user.role === "admin" || user.role === "superadmin" || user.role === "author")
        ) {
          navigate("/projects-dashboard");
          setProject("");
          setFloorPlanPreviews(null);
          setDocumentPreview(null);
          setVideoPreview(null);
          setImagePreviews(null);
          setThreeDImagePreviews(null);
        } else {
          navigate("/user-projects");
          setProject("");
          setFloorPlanPreviews(null);
          setDocumentPreview(null);
          setVideoPreview(null);
          setImagePreviews(null);
          setThreeDImagePreviews(null);
        }
      }
    } catch (error) {
      console.error("Failed to update project:", error);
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

  // Cleanup video preview URL on component unmount
  useEffect(() => {
    return () => {
      if (videoPreview) {
        URL.revokeObjectURL(videoPreview);
      }
    };
  }, [videoPreview]);

useEffect(() => {
  return () => {
    if (Array.isArray(imagePreviews)) {
      imagePreviews.forEach((preview) => {
        URL.revokeObjectURL(preview);
      });
    }
  };
}, [imagePreviews]);

useEffect(() => {
  return () => {
    if (Array.isArray(threeDImagePreviews)) {
      threeDImagePreviews.forEach((preview) => {
        URL.revokeObjectURL(preview);
      });
    }
  };
}, [threeDImagePreviews]);

useEffect(() => {
  return () => {
    if (Array.isArray(floorPlanPreviews)) {
      floorPlanPreviews.forEach((floorPlanPreview) => {
        URL.revokeObjectURL(floorPlanPreview);
      });
    }
  };
}, [floorPlanPreviews]);



  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <Box id="editProject">
          <Header title="Edit Project" />
          <ProjectForm
            project={project}
            projectImage={itemImage}
            imagePreview={itemImagePreview}
            projectVideo={itemVideo}
            videoPreview={videoPreview}
            floorPlanPreviews={floorPlanPreviews}
            projectImages={itemSlideImages}
            imagePreviews={imagePreviews}
            threeDImagePreviews={threeDImagePreviews}
            documentPreview={documentPreview}
            documentFile={documentFile}
            handleUnitTypeChange={handleUnitTypeChange}
            onUnitInputChange={handleUnitChange}
            onUnitFileChange={handleUnitFileChange}
            handleInputChange={handleInputChange}
            handleImageChange={handleImageChange}
            handleImagesChange={handleImagesChange}
            handleVideoChange={handleVideoChange}
            handleDocumentChange={handleDocumentChange}
            handleThreeDImagesChange={handleThreeDImagesChange}
            saveProject={saveProject}
          />
        </Box>
      )}
    </Box>
  );
};

export default EditProject;