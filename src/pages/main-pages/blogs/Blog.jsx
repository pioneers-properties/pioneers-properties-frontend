import React, { useContext, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { 
    getBlog, 
    selectBlog, 
    selectIsLoading, 
    getRelatedBlogs,
    likeItem,
    commentItem,
    replyItem,
    editComment,
    deleteComment,
    unlikeItem,
 } from "../../../redux/features/blog/blogSlice";
import BlogItem from "./BlogItem";
import ItemSpinner from "../../../components/global-components/ItemSpinner";
import { Context } from '../../../context/Context';

const Blog = () => {
    // App Context
    const { i18n } = useContext(Context);
    const { id } = useParams();
    const dispatch = useDispatch();
    const blogItem = useSelector(selectBlog);
    const isLoading = useSelector(selectIsLoading);
    const relatedBlogs = useSelector((state) => state.blog.relatedBlogs); // Correctly select relatedBlogs
    const [blog, setBlog] = useState(null); // Initialize with null to handle loading state
    // Get the current language from i18n for the useEffect dependency
    const currentLanguage = i18n.language;
    // Fetch the blog when the component mounts or id changes
    useEffect(() => {
        dispatch(getBlog(id));
    }, [dispatch, id, currentLanguage]);

    useEffect(() => {
        if (blogItem) {
            setBlog(blogItem);
            if (blogItem.category && id) { // Ensure category and id exist before fetching related blogs
                dispatch(getRelatedBlogs({ category: blogItem.category, blogId: id }));
            }
        }
    }, [blogItem, dispatch, id, currentLanguage]);

    // Show loader while fetching data
    if (isLoading || !blog) {
        return (
            <Box className="flex justify-center items-center w-full">
                <ItemSpinner itemPath="/blogs" relatedItems={relatedBlogs} />
            </Box>
        );
    }

    return (
        <Box className='mt-3' id="blog">
            <BlogItem 
            item={blog} 
            relatedItems={relatedBlogs} 
            likeItem={likeItem}
            commentItem={commentItem}
            replyItem={replyItem}
            editItemComment={editComment}
            deleteItemComment={deleteComment}
            unlikeItem={unlikeItem}
            />
        </Box>
    );
};

export default Blog;