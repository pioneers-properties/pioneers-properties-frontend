import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/features/auth/authSlice";
import filterReducerAuth from "../redux/features/auth/filterSlice";
import emailReducer from "../redux/features/email/emailSlice";
import propertyReducer from "./features/property/propertySlice";
import filterReducerProperty from "../redux/features/property/filterSlice";
import blogReducer from "./features/blog/blogSlice";
import filterReducerBlog from "../redux/features/blog/filterSlice";
import projectReducer from "./features/project/projectSlice";
import filterReducerProject from "../redux/features/project/filterSlice";
import videoReducer from "./features/video/videoSlice";
import filterReducerVideo from "../redux/features/video/filterSlice";
import chatReducer from '../redux/features/chat/chatSlice';
import chatAiReducer from './features/chat-ai/chatAiSlice'; // Adjust the import path as necessary
import developerReducer from './features/developer/developerSlice';
import filterReducerDeveloper from '../redux/features/developer/filterSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    email: emailReducer,
    filterReducerAuth: filterReducerAuth,
    property: propertyReducer,
    filterReducerProperty: filterReducerProperty,
    project: projectReducer,
    filterReducerProject: filterReducerProject,
    blog: blogReducer,
    video: videoReducer,
    developer: developerReducer,
    filterReducerDeveloper: filterReducerDeveloper,
    filterReducerVideo: filterReducerVideo,
    filterReducerBlog: filterReducerBlog,
    chatMessage: chatReducer,
    chatAi: chatAiReducer,
  },
});
