import axios from "axios";
import {BACKEND_URL} from "../../helper.js";
import i18n from "../../../translation/i18n.js";

const getCurrentLanguage = () => i18n.language;
const API_URL = `${BACKEND_URL}/api/developers/`;

// Create New Developer
const createDeveloper = async (formData) => {
  const response = await axios.post(API_URL, formData);
  return response.data;
};

// Get all Developers
const getDevelopers = async () => {
  const lang = getCurrentLanguage();
  const response = await axios.get(`${API_URL}?lang=${lang}`);
  return response.data;
};


// Delete a Developer
const deleteDeveloper = async (id) => {
  const response = await axios.delete(API_URL + id);
  return response.data;
};
// Get a Developer
const getDeveloper = async (id) => {
  const lang = getCurrentLanguage();
  const response = await axios.get(API_URL + id + `?lang=${lang}`);
  return response.data;
};
// Update Developer
const updateDeveloper = async (id, formData) => {
  const response = await axios.patch(`${API_URL}${id}`, formData);
  return response.data;
};

const developerService = {
  createDeveloper,
  getDevelopers,
  getDeveloper,
  deleteDeveloper,
  updateDeveloper,
};

export default developerService;