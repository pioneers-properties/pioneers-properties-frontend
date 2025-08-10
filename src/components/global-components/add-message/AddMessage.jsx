import React, { useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../Loader";
import {
  selectIsLoading,
  createChatMessage
} from "../../../redux/features/chat/chatSlice";
import { Context } from "../../../context/Context";
import MessageForm from "../message-form/MessageForm";
import mongoose from 'mongoose'; // Import mongoose for ObjectId validation

const initialState = {
  text: "",
};

const AddMessage = ({ activeUser }) => {
  const dispatch = useDispatch();
  const [message, setMessage] = useState(initialState);


  const { user, itemMediaPreview, setItemMediaPreview, itemVideoPreview, setItemVideoPreview, itemMedia, setItemMedia } = useContext(Context);
  const isLoading = useSelector(selectIsLoading);
  const { text } = message;

  // Handle input changes for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMessage((prevMessage) => ({ ...prevMessage, [name]: value }));
  };

  // Handle media upload (image or video)
  const handleMediaChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setItemMedia(file);
      setItemMediaPreview(URL.createObjectURL(file));
    } else {
      console.error("No media file selected");
      setItemMediaPreview(null);
    }
  };

   // Handle video upload (image or video)
  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setItemMedia(file);
      setItemVideoPreview(URL.createObjectURL(file));
    } else {
      console.error("No video file selected");
      setItemVideoPreview(null);
    }
  };

  // Save message to the backend
  const saveMessage = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!user) {
      alert("You must be logged in to add a message.");
      return;
    }
    
    // Validate receiver ID
    const receiverId = activeUser._id; // Get the receiver ID from activeUser
    if (!receiverId || !mongoose.Types.ObjectId.isValid(receiverId)) {
      alert("Invalid receiver ID.");
      return;
    }

    // Prepare form data
    const formData = new FormData();
    formData.append("text", text);
    formData.append("receiver", receiverId); // Use the valid receiver ID
    formData.append("sender", user._id); // Use the logged-in user's ID as the sender
    
    // Append media if available
    if (itemMedia) {
      formData.append("media", itemMedia);
    }
    
    try {
      await dispatch(createChatMessage(formData)).unwrap(); // Use unwrap to handle errors
      console.log("saveMessage called"); // Debug log
      // Reset the message state and media after successful submission
      setMessage(initialState);
      setItemMedia(null);
      setItemMediaPreview(null);
      setItemVideoPreview(null);
      // Remove the viewed status from localStorage when a new message is sent
      if (user?._id) {
        localStorage.removeItem(`messagesViewed_${user._id}`);
      }
    } catch (error) {
      console.error("Error creating message:", error);
      alert("Error creating message: " + error.message);
    }
  };

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <MessageForm
          message={message}
          handleInputChange={handleInputChange}
          handleMediaChange={handleMediaChange}
          saveMessage={saveMessage}
          handleVideoChange={handleVideoChange}
          itemVideoPreview={itemVideoPreview}
          setItemVideoPreview={setItemVideoPreview}
          itemMediaPreview={itemMediaPreview} // Pass the media preview to the form
          setItemMediaPreview={setItemMediaPreview}
        />
      )}
    </>
  );
};

export default AddMessage;
