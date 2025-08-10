import axios from "axios";
import {BACKEND_URL} from "../../helper.js";
import i18n from "../../../translation/i18n.js";

const getCurrentLanguage = () => i18n.language;
const API_URL = `${BACKEND_URL}/api/videos/`;

// Create New video
const createVideo = async (formData) => {
  const response = await axios.post(API_URL, formData);
  return response.data;
};

// Get all videos
const getVideos = async () => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}?lang=${lang}`);
  return response.data;
};

// Get all related videos
const getRelatedVideos = async ({category, videoId}) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}related/${category}/${videoId}/?lang=${lang}`);
  return response.data;
};


// Delete a video
const deleteVideo = async (id) => {
  const response = await axios.delete(API_URL + id);
  return response.data;
};
// Get a video
const getVideo = async (id) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(API_URL + id + `?lang=${lang}`);
  return response.data;
};
// Update video
const updateVideo = async (id, formData) => {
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

const videoService = {
  createVideo,
  getVideos,
  getRelatedVideos,
  getVideo,
  deleteVideo,
  updateVideo,
  likeItem,
  unlikeItem,
  commentItem,
  replyItem,
  editComment,
  deleteComment,
};

export default videoService;