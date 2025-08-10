import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Box } from "@mui/material";
import BlogForm from "../../../components/dashboard-components/blog/blogForm/BlogForm";
import {
  getBlog,
  updateBlog,
  selectBlog,
  selectIsLoading,
} from "../../../redux/features/blog/blogSlice";
import Header from "../../../components/dashboard-components/Header";
import Loader from "../../../components/global-components/Loader";

const EditBlog = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const blogEdit = useSelector(selectBlog);
  const isLoading = useSelector(selectIsLoading);

  const [blog, setBlog] = useState({
    name: "",
    category: "",
    description: "",
    tags: [],
    blogItems: [],
  });

  const [blogImage, setBlogImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    dispatch(getBlog(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (blogEdit) {
      setBlog({
        name: blogEdit.name || "",
        category: blogEdit.category || "",
        description: blogEdit.description || "",
        tags: blogEdit.tags || [],
        blogItems: blogEdit.blogItems || [],
      });
      setImagePreview(blogEdit.image ? blogEdit.image.filePath : null);
    }
  }, [blogEdit]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "tags") {
      setBlog((prevBlog) => ({
        ...prevBlog,
        [name]: value.split(/[,]/).map((tag) => tag.trim()),
      }));
    } else {
      setBlog((prevBlog) => ({ ...prevBlog, [name]: value }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBlogImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleBlogItemImageChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const updatedBlogItems = [...blog.blogItems];
      updatedBlogItems[index] = {
        ...updatedBlogItems[index],
        image: file,
        imagePreview: URL.createObjectURL(file),
      };
      setBlog((prev) => ({ ...prev, blogItems: updatedBlogItems }));
    }
  };

  const handleBlogItemChange = (index, e) => {
    const { name, value } = e.target;
    const updatedBlogItems = [...blog.blogItems];
    updatedBlogItems[index] = { ...updatedBlogItems[index], [name]: value };
    setBlog((prev) => ({ ...prev, blogItems: updatedBlogItems }));
  };

  const addBlogItem = () => {
    setBlog((prev) => ({
      ...prev,
      blogItems: [
        ...prev.blogItems,
        {
          name: "",
          description: "",
          image: null,
        },
      ],
    }));
  };

  const removeBlogItem = (index) => {
    const updatedBlogItems = blog.blogItems.filter((_, i) => i !== index);
    setBlog((prev) => ({ ...prev, blogItems: updatedBlogItems }));
  };

  const saveBlog = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    
    // Append basic blog data
    formData.append("name", blog.name);
    formData.append("category", blog.category);
    formData.append("description", blog.description);
    formData.append("tags", JSON.stringify(blog.tags));
    formData.append("blogItems", JSON.stringify(blog.blogItems)); // Serialize blogItems as JSON

    // Append blog image if it exists
    if (blogImage) {
      formData.append("image", blogImage);
    }
  
    try {
      // Dispatch the updateBlog action and handle the response
      const resultAction = await dispatch(updateBlog({ id, formData }));
      if (updateBlog.fulfilled.match(resultAction)) {
        navigate("/dashboard-blogs");
      } else {
        console.error("Failed to update the blog:", resultAction.error);
      }
    } catch (error) {
      console.error("An error occurred while updating the blog:", error);
    }
  };

  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <div id="editBlog">
          <Header title="Edit Blog" />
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

export default EditBlog;
