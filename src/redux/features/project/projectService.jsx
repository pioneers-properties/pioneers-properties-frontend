import axios from "axios";
import {BACKEND_URL} from "../../helper.js";
import i18n from "../../../translation/i18n.js";
const API_URL = `${BACKEND_URL}/api/projects/`;
const getCurrentLanguage = () => i18n.language;

// Create New Project
const createProject = async (formData) => {
  const response = await axios.post(API_URL, formData);
  return response.data;
};

// Send Project Verification Email
const sendProjectVerificationEmail = async (formData) => {
  const response = await axios.post(API_URL + "sendProjectVerificationEmail", formData);
  return response.data.message;
};

// Verify Project
const verifyProject = async (verificationToken) => {
  const response = await axios.patch(
    `${API_URL}verifyProject/${verificationToken}`
  );
  return response.data;
};


// Get all Projects
const getProjects = async () => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}?lang=${lang}`);
  return response.data;
};

// getMyProjects
const getMyProjects = async () => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}myProjects/?lang=${lang}`);
  return response.data;
};

// Get all related Projects
const getRelatedProjects = async ({itemType, projectId}) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}related/${itemType}/${projectId}/?lang=${lang}`);
  return response.data;
};

// Get a Project ByTag
const getProjectByTag = async ({tag, projectId}) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}related/${tag}/${projectId}/?lang=${lang}`);
  return response.data;
};

// Delete a Project
const deleteProject = async (id) => {
  const response = await axios.delete(API_URL + id);
  return response.data;
};
// Get a Project
const getProject = async (id) => {
  const lang = getCurrentLanguage();
  const response = await  await axios.get(API_URL + id + `?lang=${lang}`);
  return response.data;
};


// Get a Project
const getProjectByName = async (name) => {
  const response = await axios.get(API_URL + name);
  return response.data;
};
// Update Project
const updateProject = async (id, formData) => {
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

// rateProject
const rateProject = async ({ itemId, userId, rating }) => {
  const response = await axios.post(`${API_URL}${itemId}/rate`, { userId, rating });
  return response.data;
};

// addProjectToFavorite
const addProjectToFavorite = async ({ itemId, userId }) => {
  const response = await axios.post(`${API_URL}${itemId}/favorite`, { userId });
  return response.data;
};

// addProjectToCompare
const addProjectToCompare = async ({ itemId, userId }) => {
  const response = await axios.post(`${API_URL}${itemId}/compare`, { userId });
  return response.data;
};

// removeProjectFromFavorite
const removeProjectFromFavorite = async ({ itemId, userId }) => {
  const response = await axios.delete(`${API_URL}${itemId}/favorite`, { userId });
  return response.data;
};

// removeProjectFromCompare
const removeProjectFromCompare = async ({ itemId, userId }) => {
  const response = await axios.delete(`${API_URL}${itemId}/compare`, { userId });
  return response.data;
};

// getUserProjectFavorites
const getUserProjectFavorites = async (userId) => {
  const response = await axios.get(`${API_URL}favorites/${userId}`);
  return response.data;
};


// getUserProjectCompares
const getUserProjectCompares = async (userId) => {
  const response = await axios.get(`${API_URL}compares/${userId}`);
  return response.data;
};

// clearProjectFavorites
const clearProjectFavorites = async (userId) => {
  const response = await axios.delete(`${API_URL}favorites/${userId}`);
  return response.data;
};

// clearProjectCompares
const clearProjectCompares = async (userId) => {
  const response = await axios.delete(`${API_URL}compares/${userId}`);
  return response.data;
};

const projectService = {
  createProject,
  sendProjectVerificationEmail,
  verifyProject,
  getProjects,
  getRelatedProjects,
  getProject,
  getProjectByName,
  getMyProjects,
  getProjectByTag,
  deleteProject,
  updateProject,
  commentItem,
  replyItem,
  editComment,
  deleteComment,
  rateProject,
  addProjectToFavorite,
  addProjectToCompare,
  removeProjectFromFavorite,
  removeProjectFromCompare, 
  getUserProjectFavorites,
  getUserProjectCompares,
  clearProjectFavorites,
  clearProjectCompares,
};

export default projectService;