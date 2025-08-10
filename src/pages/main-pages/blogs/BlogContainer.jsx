import React, { useEffect } from "react";
import {
  selectFilteredBlogs,
} from "../../../redux/features/blog/filterSlice";
import BlogsContainer from "../../../components/global-components/blogs-container/BlogsContainer";
import BlogsSectionContainer from "../../../components/global-components/BlogsSectionContainer/BlogsSectionContainer";
import { useContext } from "react";
import { Context } from "../../../context/Context";
import {
  FILTER_BLOGS,
} from "../../../redux/features/blog/filterSlice";
import {
  CALC_CATEGORY,
} from "../../../redux/features/blog/blogSlice";
import { useDispatch } from "react-redux";


const BlogContainer = () => {
  // dispatch
  const dispatch = useDispatch();
  // Context
  const {  
    blogs, 
    search, 
    setSearch, 
    setBlogCategory,
    setBlogsNumState
   } = useContext(Context);
  // calculate blogs
  useEffect(() => {
    dispatch(CALC_CATEGORY(blogs));
  }, [dispatch, blogs]);
  
    // Filter Blogs
    useEffect(() => {
      dispatch(FILTER_BLOGS({ blogs, search }));
    }, [blogs, search, dispatch]);


  return (
    <BlogsSectionContainer 
      setNumState={setBlogsNumState}
      setCategoryState={setBlogCategory}
      categoryState={setBlogCategory}
      items={blogs}
      selectFilteredItems={selectFilteredBlogs}
      search={search}
      setSearch={setSearch}
      children={<BlogsContainer 
        items={blogs} 
        itemPath="blog"
         />}
    />
  );
};

export default BlogContainer;