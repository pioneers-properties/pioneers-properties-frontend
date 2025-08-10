import React, { useState, useEffect, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FILTER_BLOGS,
  selectFilteredBlogs,
} from "../../../../redux/features/blog/filterSlice";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import {
  deleteBlog,
  getBlogs,
} from "../../../../redux/features/blog/blogSlice";
import { useParams } from "react-router-dom";
import { selectIsLoggedIn } from "../../../../redux/features/auth/authSlice";
import { getBlog } from "../../../../redux/features/blog/blogSlice";
import TableItemsContainer from "./TableItemsContainer";
import { Box, useTheme } from "@mui/material";
import { tokens } from "../../../../theme";
import useRedirectLoggedOutUser from "../../../../customHook/useRedirectLoggedOutUser";
import {
  CALC_CATEGORY,
} from "../../../../redux/features/blog/blogSlice";
import BlogsSectionContainer from "../../../global-components/BlogsSectionContainer/BlogsSectionContainer";
import BlogSummary from "../blogSummary/BlogSummary";
import { Context } from "../../../../context/Context";
import ItemsStates from "../../../global-components/ItemsStates";
import i18n from "../../../../translation/i18n";



const BlogList = () => {
  
  useRedirectLoggedOutUser("/");
  // Context
  const {  
    t,
    search, 
    setSearch,   
    blogCategory, 
    setBlogCategory,
    currentBlogs,
    } = useContext(Context);
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  // A hook to access the redux dispatch function
  const dispatch = useDispatch();
  // Use Params for id 
  const { id } = useParams();

    // Get the current language from i18n for the useEffect dependency
    const currentLanguage = i18n.language;

  // Selecting Login Status
  const isLoggedIn = useSelector(selectIsLoggedIn);
  // blog State Selecting
  const { blogs, isError, message } = useSelector(
    (state) => state.blog
    );

  // Get Blogs
  useEffect(() => {
    dispatch(getBlogs());
  }, [dispatch, currentLanguage]);

  // Set Blogs Number State
  const [blogsNumState, setBlogsNumState] = useState(blogs ? blogs?.length : null);

  // Get Blog Depend On Login Status
  useEffect(() => {
    if (isLoggedIn === true) {
      dispatch(getBlog(id));
    }

    if (isError) {
      console.log(message);
    }
  }, [isLoggedIn, isError, message, dispatch]);

  // Blog Deleting Function
  const delBlog = async (id) => {
    console.log(id);
    await dispatch(deleteBlog(id));
    await dispatch(getBlogs());
  };

  // Confirm of blog Deleting Function
  const confirmDelete = (id) => {
    confirmAlert({
      title: "Delete Blog",
      message: "Are you sure you want to delete this blog.",
      buttons: [
        {
          label: "Delete",
          onClick: () => delBlog(id),
        },
        {
          label: "Cancel",
          // onClick: () => alert('Click No')
        },
      ],
    });
  };

// calculate blogs
useEffect(() => {
  dispatch(CALC_CATEGORY(blogs));
}, [dispatch, blogs]);

  // blogs Filtering Side Effect
  useEffect(() => {
    dispatch(FILTER_BLOGS({ blogs, search }));
  }, [blogs, search, dispatch]);


  return (
    <Box className="blog-list dashboard-items-list flex flex-col items-center justify-center w-full">
      <BlogSummary blogs={blogs} />
      <hr />
      <div className="w-full flex flex-col justify-between items-center">
        <div className="flex flex-col justify-between mb-3">
          <span>
            <h3 style={{
              color: colors.grey[500],
            }}>{t("dashboard.inventoryItems")}</h3>
          </span>
        </div>
        <BlogsSectionContainer 
          setNumState={setBlogsNumState}
          setCategoryState={setBlogCategory}
          categoryState={blogCategory}
          items={blogs}
          children={
            <TableItemsContainer 
              blogs={blogs} 
              currentBlogs={currentBlogs}
              confirmDelete={confirmDelete}  
              ItemsStatesBar={<ItemsStates 
                categoryState={blogCategory} numState={blogsNumState} />}
              />}
          selectFilteredItems={selectFilteredBlogs}
          search={search}
          setSearch={setSearch}
        />
      </div>
    </Box>
  );
};

export default BlogList;