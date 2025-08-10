import axios from "axios";
import {BACKEND_URL} from "../../helper";
import i18n from "../../../translation/i18n.js";
const getCurrentLanguage = () => i18n.language;
const API_URL = `${BACKEND_URL}/api/blogs/`;

// Create New Blog
const createBlog = async (formData) => {
  const response = await axios.post(API_URL, formData);
  return response.data;
};

// Get all blogs
const getBlogs = async () => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}?lang=${lang}`);
  return response.data;
};

// Get all related blogs
const getRelatedBlogs = async ({category, blogId}) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}related/${category}/${blogId}/?lang=${lang}`);
  return response.data;
};

// Delete a blog
const deleteBlog = async (id) => {
  const response = await axios.delete(API_URL + id);
  return response.data;
};
// Get a blog
const getBlog = async (id) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(API_URL + id + `?lang=${lang}`);
  return response.data;
};
// Update blog
const updateBlog = async (id, formData) => {
  const response = await axios.patch(`${API_URL}${id}`, formData);
  return response.data;
};


// LikeItem
const likeItem = async ({ itemId, userId }) => {
  const response = await axios.post(`${API_URL}${itemId}/like`, { userId });
  return response.data;
};

// unlikeItem
const unlikeItem = async ({ itemId, userId }) => {
  const response = await axios.post(`${API_URL}${itemId}/unlike`, { userId });
  return response.data;
};

// commentItem
const commentItem = async ({ itemId, comment, userName, userPhoto }) => {
  const response = await axios.post(`${API_URL}${itemId}`, { comment, userName, userPhoto });
  return response.data;
};

// Service function to reply to a comment
const replyItem = async (commentId, itemId, { reply, userName, userPhoto }) => {
  const response = await axios.post(`${API_URL}${itemId}/comments/${commentId}`, { reply, userName, userPhoto });
  return response.data; // Return the response data
};


// Service function to edit a comment
const editComment = async (commentId, { comment }) => {
  const response = await axios.put(`${API_URL}comments/${commentId}`, { comment });
  return response.data; // Return the updated comment data
};

// Service function to delete a comment
const deleteComment = async (commentId) => {
  await axios.delete(`${API_URL}comments/${commentId}`); // Send a DELETE request
  return commentId; // Return the commentId to confirm deletion
};

 // Get blog likes

const blogService = {
  createBlog,
  getBlogs,
  getRelatedBlogs,
  getBlog,
  deleteBlog,
  updateBlog,
  likeItem,
  unlikeItem,
  commentItem,
  replyItem,
  editComment,
  deleteComment,
};

export default blogService;