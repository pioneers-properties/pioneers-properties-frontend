import axios from "axios";
import {BACKEND_URL} from "../../helper.js";

const API_URL = `${BACKEND_URL}/api/chat/`;

// Create New Message
const createChatMessage = async (formData) => {
  const response = await axios.post(API_URL, formData);
  return response.data;
};


// Get all messages
const getChatMessages = async () => {
  const response = await axios.get(`${API_URL}`);
  return response.data;
};

// Delete a Message
const deleteChatMessage = async (id) => {
  const response = await axios.delete(API_URL + id);
  return response.data;
};
// Get a Message
const getChatMessage = async (id) => {
  const response = await axios.get(API_URL + id);
  return response.data;
};

// Update Message
const updateChatMessage = async (id, formData) => {
  const response = await axios.patch(`${API_URL}${id}`, formData);
  return response.data;
};

// clearAllUserChats
const clearAllUserChats = async () => {
  const response = await axios.delete(`${API_URL}messages`);
  return response.data;
};

const MessageService = {
  createChatMessage,
  getChatMessages,
  getChatMessage,
  deleteChatMessage,
  updateChatMessage,
  clearAllUserChats,
};

export default MessageService;