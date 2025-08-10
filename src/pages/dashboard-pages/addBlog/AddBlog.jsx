import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../../../components/global-components/Loader";
import BlogForm from "../../../components/dashboard-components/blog/blogForm/BlogForm";
import {
  createBlog,
  selectIsLoading,
} from "../../../redux/features/blog/blogSlice";
import Header from "../../../components/dashboard-components/Header";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import useRedirectLoggedOutUser from "../../../customHook/useRedirectLoggedOutUser";

const initialState = {
  name: "",
  category: "",
  description: "",
  tags: [],
  blogItems: [],
};

const AddBlog = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(initialState);
  const [blogImage, setBlogImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const { t } = useTranslation();
  const isLoading = useSelector(selectIsLoading);

  useRedirectLoggedOutUser("/");

  const { 
    name, 
    category, 
    description, 
    tags, 
    blogItems 
  } = blog;


    // Handle input changes for text fields
    const handleInputChange = (e) => {
      const { name, value } = e.target;
  
      // Handle tags and tags_ar as arrays
      if (name === "tags") {
        setBlog((prevBlog) => ({
          ...prevBlog,
          [name]: value.split(/[,،]/).map((tag) => tag.trim()), // Convert comma-separated string to array
        }));
      } else {
        setBlog((prevBlog) => ({ ...prevBlog, [name]: value }));
      }
    };
  


  const handleBlogItemChange = (index, e) => {
    const { name, value } = e.target;
    const updatedBlogItems = [...blogItems];
    updatedBlogItems[index] = { ...updatedBlogItems[index], [name]: value };
    
    // Only update if the blogItems have changed
    if (JSON.stringify(blogItems) !== JSON.stringify(updatedBlogItems)) {
      setBlog((prevBlog) => ({ ...prevBlog, blogItems: updatedBlogItems }));
    }
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setBlogImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleBlogItemImageChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const updatedBlogItems = [...blog.blogItems];
      updatedBlogItems[index] = {
        ...updatedBlogItems[index],
        image: file, // Store the file for submission
        imagePreview: URL.createObjectURL(file), // Set the image preview URL
      };
      setBlog((prev) => ({ ...prev, blogItems: updatedBlogItems })); // Update the blog state
    }
  };

  const addBlogItem = () => {
    setBlog((prev) => ({
      ...prev,
      blogItems: [...prev.blogItems, 
        {
          name: "", 
          description: "", 
          image: null, 
          imagePreview: null 
        }],
    }));
  };

  const removeBlogItem = (index) => {
    const updatedBlogItems = blogItems.filter((_, i) => i !== index);
    setBlog({ ...blog, blogItems: updatedBlogItems });
  };

  const generateKSKU = (category) => {
    const letter = category.slice(0, 3).toUpperCase();
    const number = Date.now();
    return `${letter}-${number}`;
  };

  const saveBlog = async (e) => {
    e.preventDefault();
    // Ensure tags and tags_ar are arrays
    const tagsArray = Array.isArray(tags) ? tags : tags.split(",").map((tag) => tag.trim());
    
    const formData = new FormData();
    formData.append("name", name);
    const skus = [
      generateKSKU(category), 
    ];
    formData.append("sku", JSON.stringify(skus));
    formData.append("category", category);
    formData.append("description", description);
    formData.append("tags", JSON.stringify(tagsArray)); // Append tags as an array
    formData.append("image", blogImage);

    // Append blogItems images and data
    blogItems.forEach((item) => {
      if (item.image) {
        formData.append("blogItemImages", item.image);
      }
    });
    formData.append("blogItems", JSON.stringify(blogItems));

    try {
      await dispatch(createBlog(formData));
      navigate("/dashboard-blogs");
    } catch (error) {
      console.error("Error saving blog:", error);
    }
  };

  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <div id="addBlog">
          <Header title={t("dashboard.addItem")} />
          <BlogForm
            blog={blog}
            imagePreview={imagePreview}
            handleInputChange={handleInputChange}
            handleImageChange={handleImageChange}
            saveBlog={saveBlog}
            blogItems={blog.blogItems}
            handleBlogItemChange={handleBlogItemChange}
            handleBlogItemImageChange={handleBlogItemImageChange}
            addBlogItem={addBlogItem}
            removeBlogItem={removeBlogItem}
          />
        </div>
      )}
    </Box>
  );
};

export default AddBlog;