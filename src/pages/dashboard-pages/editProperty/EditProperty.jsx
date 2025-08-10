import React, { useCallback, useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Box } from "@mui/material";
import PropertyForm from "../../../components/dashboard-components/property/propertyForm/PropertyForm";
import {
  getProperty,
  selectProperty,
  updateProperty,
  selectIsLoading,
} from "../../../redux/features/property/propertySlice";
import Header from "../../../components/dashboard-components/Header";
import Loader from "../../../components/global-components/Loader";
import { Context } from "../../../context/Context";

const EditProperty = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const propertyEdit = useSelector(selectProperty);
  const isLoading = useSelector(selectIsLoading);

  const [property, setProperty] = useState({
    name: "",
    developerName: "",
    description: "",
    projectName: "",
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
    listingDate: "",
    tags: [],
    keyFeatures: "",
    locationFeatures: "",
    paymentPlan: "",
    downPayment: "",
    duringConstruction: "",
    onHandover: "",
    features: [],
    floorPlans: [],
    floorPlansTypes: [],
    videoUrl: "",
    image: null,
    video: null,
    itemSlideImages: [],
    itemThreeDImages: [],
  });

  const { 
    user,
    itemImage,
    setItemImage,
    itemImagePreview,
    setItemImagePreview,
    floorPlanImageState,
    itemFloorPlanPropertyImage,
    setItemFloorPlanPropertyImage,
    floorPlanPreviewsProperty,
    setFloorPlanPreviewsProperty,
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

  // Fetch property details on component mount
  useEffect(() => {
    dispatch(getProperty(id));
  }, [dispatch, id]);

  // Populate property state when propertyEdit is updated
  useEffect(() => {
    if (propertyEdit) {
      setProperty({
        name: propertyEdit.name || "",
        developerName: propertyEdit.developerName || "",
        description: propertyEdit.description || "",
        projectName: propertyEdit.projectName || "",
        itemType: propertyEdit.itemType || "",
        floorPlansTypes: propertyEdit.floorPlansTypes || [],
        floorPlans: propertyEdit.floorPlans?.map(floorPlan => ({
        ...floorPlan,
        floorPlanImage: floorPlan.floorPlanImage || null
      })) || [],
        propertyOption: propertyEdit.propertyOption || "",
        price: propertyEdit.price || "",
        liveDemo: propertyEdit.liveDemo || "",
        hasShow: propertyEdit.hasShow || false,
        isFeatured: propertyEdit.isFeatured || false,
        isOffPlan: propertyEdit.isOffPlan || false,
        status: propertyEdit.status || "",
        beds: propertyEdit.beds || "",
        baths: propertyEdit.baths || "",
        cars: propertyEdit.cars || "",
        area: propertyEdit.area || "",
        listingDate: propertyEdit.listingDate || "",
        keyFeatures: propertyEdit.keyFeatures || "",
        locationFeatures: propertyEdit.locationFeatures || "",
        paymentPlan: propertyEdit.paymentPlan || "",
        downPayment: propertyEdit.downPayment || "",
        duringConstruction: propertyEdit.duringConstruction || "",
        onHandover: propertyEdit.onHandover || "",
        features: propertyEdit.features || [],
        tags: propertyEdit.tags || [],
        image: propertyEdit.image || null,
        video: propertyEdit.video || null,
        videoUrl: propertyEdit.videoUrl || null,
        itemSlideImages: propertyEdit.itemSlideImages || [],
        document: propertyEdit.document || null,
      });
      setItemImagePreview(propertyEdit.image ? propertyEdit.image.filePath : null);
      setImagePreviews((propertyEdit.itemSlideImages || []).map(img => img.filePath));
      setThreeDImagePreviews((propertyEdit.itemThreeDImages || []).map(img => img.filePath));
      setVideoPreview(propertyEdit.video ? propertyEdit.video.filePath : null);
      setFloorPlanPreviewsProperty((propertyEdit.floorPlans || [])?.map(floorPlan => 
          floorPlan.floorPlanImage?.filePath || null
        ) || []
      );
      // Set preview if document is an image
      if (propertyEdit.document && propertyEdit.document.fileType && propertyEdit.document.fileType.startsWith('image/')) {
        setDocumentPreview(propertyEdit.document.filePath);
      } else {
        setDocumentPreview(null);
      }
    }
  }, [propertyEdit, setItemImagePreview, setImagePreviews, setThreeDImagePreviews, setFloorPlanPreviewsProperty, setVideoPreview, setDocumentPreview]);

  // Handle input changes for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Handle tags as arrays
    if (name === "tags") {
      setProperty((prevProperty) => ({
        ...prevProperty,
        [name]: value.split(/[,]/).map((tag) => tag.trim()), // Split tags by commas and trim whitespace
      }));
    } else {
      setProperty((prevProperty) => ({ ...prevProperty, [name]: value }));
    }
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


  // Handle multiple image uploads (additional property images)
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
      const validTypes = ["application/pdf", "image/jpeg", "image/png", "image/gif"];
      if (!validTypes.includes(file.type)) {
        alert("Please upload a valid PDF or image file.");
        setDocumentFile(null);
        setDocumentPreview(null);
        return;
      }
      
      // Validate file size
      const maxSize = 20 * 1024 * 1024;
      if (file.size > maxSize) {
        alert("File size exceeds the 10MB limit.");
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

  // Save property to the database
  const saveProperty = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", property.name);
    formData.append("developerName", property.developerName);
    formData.append("description", property.description);
    formData.append("projectName", property.projectName);
    formData.append("itemType", property.itemType);
    formData.append("floorPlansTypes", JSON.stringify(property.floorPlansTypes));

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
    formData.append("propertyOption", property.propertyOption);
    formData.append("price", property.price);
    formData.append("liveDemo", property.liveDemo);
    formData.append("hasShow", property.hasShow);
    formData.append("isFeatured", property.isFeatured);
    formData.append("isOffPlan", property.isOffPlan);
    formData.append("status", property.status);
    formData.append("beds", property.beds);
    formData.append("baths", property.baths);
    formData.append("cars", property.cars);
    formData.append("area", property.area);
    formData.append("listingDate", property.listingDate);
    formData.append("keyFeatures", property.keyFeatures);
    formData.append("locationFeatures", property.locationFeatures);
    formData.append("paymentPlan", property.paymentPlan);
    formData.append("downPayment", property.downPayment);
    formData.append("duringConstruction", property.duringConstruction);
    formData.append("onHandover", property.onHandover);
    formData.append("features", JSON.stringify(property.features));
    formData.append("tags", JSON.stringify(property.tags));

    if (itemImage) {
      formData.append("image", itemImage);
    }
    if (itemVideo) {
      formData.append("video", itemVideo);
    }
    if (property.videoUrl) {
      formData.append("videoUrl", property.videoUrl);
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
      const result = await dispatch(updateProperty({ id, formData }));
      if (updateProperty.fulfilled.match(result)) {
        if (
          user &&
          (user.role === "admin" || user.role === "superadmin" || user.role === "author")
        ) {
          navigate("/properties-dashboard");
          setProperty("");
          setFloorPlanPreviewsProperty(null);
          setDocumentPreview(null);
          setVideoPreview(null);
          setImagePreviews(null);
        } else {
          navigate("/user-properties");
          setProperty("");
          setFloorPlanPreviewsProperty(null);
          setDocumentPreview(null);
          setVideoPreview(null);
          setImagePreviews(null);
        }
      }
    } catch (error) {
      console.error("Failed to update property:", error);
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
    if (Array.isArray(floorPlanPreviewsProperty)) {
      floorPlanPreviewsProperty.forEach((floorPlanPreview) => {
        URL.revokeObjectURL(floorPlanPreview);
      });
    }
  };
}, [floorPlanPreviewsProperty]);


  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <Box id="editProperty">
          <Header title="Edit Property" />
          <PropertyForm
            property={property}
            propertyImage={itemImage}
            imagePreview={itemImagePreview}
            propertyVideo={itemVideo}
            videoPreview={videoPreview}
            floorPlanImageState={floorPlanImageState}
            floorPlanPreviewsProperty={floorPlanPreviewsProperty}
            propertyImages={itemSlideImages}
            imagePreviews={imagePreviews}
            threeDImagePreviews={threeDImagePreviews}
            documentPreview={documentPreview}
            documentFile={documentFile}
            handleInputChange={handleInputChange}
            handleImageChange={handleImageChange}
            handleImagesChange={handleImagesChange}
            handleFloorPlanTypeChange={handleFloorPlanTypeChange}
            handleFloorPlanFileChange={handleFloorPlanFileChange}
            handleFloorPlansChange={handleFloorPlansChange}
            handleThreeDImagesChange={handleThreeDImagesChange}
            handleVideoChange={handleVideoChange}
            handleDocumentChange={handleDocumentChange}
            saveProperty={saveProperty}
          />
        </Box>
      )}
    </Box>
  );
};

export default EditProperty;
