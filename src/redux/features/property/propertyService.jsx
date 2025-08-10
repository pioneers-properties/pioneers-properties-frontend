import axios from "axios";
import {BACKEND_URL} from "../../helper.js";
import i18n from "../../../translation/i18n.js";

const API_URL = `${BACKEND_URL}/api/properties/`;

const getCurrentLanguage = () => i18n.language;


// Create New Property
const createProperty = async (formData) => {
  const response = await axios.post(API_URL, formData);
  return response.data;
};

// Send Property Verification Email
const sendPropertyVerificationEmail = async (formData) => {
  const response = await axios.post(API_URL + "sendPropertyVerificationEmail", formData);
  return response.data.message;
};

// Verify Property
const verifyProperty = async (verificationToken) => {
  const response = await axios.patch(
    `${API_URL}verifyProperty/${verificationToken}`
  );
  return response.data;
};


// Get all Properties
const getProperties = async () => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}?lang=${lang}`);
  return response.data;
};

// getMyProperties
const getMyProperties = async () => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}myProperties/?lang=${lang}`);
  return response.data;
};

// Get all related Properties
const getRelatedProperties = async ({itemType, propertyId}) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}related/${itemType}/${propertyId}/?lang=${lang}`);
  return response.data;
};

// Get all related Projects
const getRelatedProProjects = async ({projectName, propertyId}) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}related/${projectName}/${propertyId}/?lang=${lang}`);
  return response.data;
};

// Get a property ByTag
const getPropertyByTag = async ({tag, propertyId}) => {
  const response = await axios.get(`${API_URL}related/${tag}/${propertyId}`);
  return response.data;
};

// Delete a property
const deleteProperty = async (id) => {
  const response = await axios.delete(API_URL + id);
  return response.data;
};
// Get a property
// const getProperty = async (id) => {
//   const lang = getCurrentLanguage();
//   const response = await axios.get(`${API_URL}${id}/xml?lang=${lang}`);
//   return response.data;
// };

const getProperty = async (id) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}${id}/?lang=${lang}`);
  return response.data;
};



// Update property
const updateProperty = async (id, formData) => {
  const response = await axios.patch(`${API_URL}${id}`, formData);
  return response.data;
};

// commentItem
const commentItem = async ({ itemId, comment, userName, userPhoto }) => {
  const response = await axios.post(`${API_URL}${itemId}`, { comment, userName, userPhoto });
  return response.data;
};

// Project function to reply to a comment
const replyItem = async (commentId, itemId, { reply, userName, userPhoto }) => {
  const response = await axios.post(`${API_URL}${itemId}/comments/${commentId}`, { reply, userName, userPhoto });
  return response.data; // Return the response data
};


// function to edit a comment
const editComment = async (commentId, { comment }) => {
  const response = await axios.put(`${API_URL}comments/${commentId}`, { comment });
  return response.data; // Return the updated comment data
};

// function to delete a comment
const deleteComment = async (commentId) => {
  await axios.delete(`${API_URL}comments/${commentId}`); // Send a DELETE request
  return commentId; // Return the commentId to confirm deletion
};

// rateProperty
const rateProperty = async ({ itemId, userId, rating }) => {
  const response = await axios.post(`${API_URL}${itemId}/rate`, { userId, rating });
  return response.data;
};

// addToFavorite
const addToFavorite = async ({ itemId, userId }) => {
  const response = await axios.post(`${API_URL}${itemId}/favorite`, { userId });
  return response.data;
};

// addToCompare
const addToCompare = async ({ itemId, userId }) => {
  const response = await axios.post(`${API_URL}${itemId}/compare`, { userId });
  return response.data;
};

// removeFromFavorite
const removeFromFavorite = async ({ itemId, userId }) => {
  const response = await axios.delete(`${API_URL}${itemId}/favorite`, { userId });
  return response.data;
};

// removeFromCompare
const removeFromCompare = async ({ itemId, userId }) => {
  const response = await axios.delete(`${API_URL}${itemId}/compare`, { userId });
  return response.data;
};

// getUserFavorites
const getUserFavorites = async (userId) => {
  const response = await axios.get(`${API_URL}favorites/${userId}`);
  return response.data;
};


// getUserCompares
const getUserCompares = async (userId) => {
  const response = await axios.get(`${API_URL}compares/${userId}`);
  return response.data;
};

// clearPropertyFavorites
const clearPropertyFavorites = async (userId) => {
  const response = await axios.delete(`${API_URL}favorites/${userId}`);
  return response.data;
};


// clearPropertyCompares
const clearPropertyCompares = async (userId) => {
  const response = await axios.delete(`${API_URL}compares/${userId}`);
  return response.data;
};

const propertyService = {
  createProperty,
  sendPropertyVerificationEmail,
  verifyProperty,
  getProperties,
  getRelatedProperties,
  getRelatedProProjects,
  getProperty,
  getMyProperties,
  getPropertyByTag,
  deleteProperty,
  updateProperty,
  commentItem,
  replyItem,
  editComment,
  deleteComment,
  rateProperty,
  addToFavorite,
  addToCompare,
  removeFromFavorite,
  removeFromCompare, 
  getUserFavorites,
  getUserCompares,
  clearPropertyFavorites,
  clearPropertyCompares,
};

export default propertyService;
