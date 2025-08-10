import React, { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box } from "@mui/material";
import {
  getChatMessage,
  selectChatMessage,
  updateChatMessage,
  selectIsLoading,
} from "../../../redux/features/chat/chatSlice";
import Loader from "../../../components/global-components/Loader";
import { Context } from "../../../context/Context";
import MessageForm from "../message-form/MessageForm";

const EditMessage = ({ id }) => {
  const dispatch = useDispatch();

  const messageEdit = useSelector(selectChatMessage);
  const isLoading = useSelector(selectIsLoading);

  const [message, setMessage] = useState({
    text: "",
    media: null,
  });

  const { 
    itemMedia, 
    setItemMedia,
    itemMediaPreview, 
    setItemMediaPreview,
    setEditMiniChat,
    itemVideoPreview, 
    setItemVideoPreview,
  } = useContext(Context);

  // Fetch message details on component mount
  useEffect(() => {
    dispatch(getChatMessage(id));
  }, [dispatch, id]);

  // Populate message state when messageEdit is updated
  useEffect(() => {
    if (messageEdit) {
      setMessage({
        text: messageEdit.text || "",
        media: messageEdit.media || null,
      });
      setItemMediaPreview(messageEdit.media ? messageEdit.media.filePath : null);
    }
  }, [messageEdit, setItemMediaPreview]);

  // Handle input changes for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMessage((prevMessage) => ({ ...prevMessage, [name]: value }));
  };

  // Handle media file selection (image or video)
  const handleMediaChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif',];
      if (allowedTypes.includes(file.type)) {
        setItemMedia(file);
        setItemMediaPreview(URL.createObjectURL(file));
      } else {
        alert("Please select a valid image or video file.");
        return;
      }
    } else {
      console.error("No media file selected");
      setItemMediaPreview(null);
    }
  };

    // Handle media file selection (image or video)
  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['video/mp4', 'video/webm'];
      if (allowedTypes.includes(file.type)) {
        setItemMedia(file);
        setItemVideoPreview(URL.createObjectURL(file));
      } else {
        alert("Please select a valid image or video file.");
        return;
      }
    } else {
      console.error("No media file selected");
      setItemVideoPreview(null);
    }
  };

  // Remove media file
  const handleRemoveMedia = () => {
    setItemMedia(null);
    setItemMediaPreview(null);
  };

  // Save message to the database
  const saveMessage = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("text", message.text);
    
    // Append media if available
    if (itemMedia) {
      formData.append("media", itemMedia);
    }
    
    try {
      await dispatch(updateChatMessage({ id, formData })).unwrap();
      setEditMiniChat(false);
      setMessage({ text: "", media: null });
      setItemMedia(null);
      setItemMediaPreview(null);
    } catch (error) {
      console.error("Failed to update message:", error);
      alert("Failed to update message. Please try again.");
    }
  };

  // Cleanup media preview URL on component unmount
  useEffect(() => {
    return () => {
      if (itemMediaPreview) {
        URL.revokeObjectURL(itemMediaPreview);
      }
    };
  }, [itemMediaPreview]);

  return (
    <Box p="20px">
      {isLoading ? (
        <Loader />
      ) : (
        <Box id="editMessage">
          <MessageForm
            message={message}
            handleVideoChange={handleVideoChange}
            itemVideoPreview={itemVideoPreview}
            setItemVideoPreview={setItemVideoPreview}
            itemMediaPreview={itemMediaPreview}
            setItemMediaPreview={setItemMediaPreview}
            handleInputChange={handleInputChange}
            handleMediaChange={handleMediaChange}
            handleRemoveMedia={handleRemoveMedia}
            saveMessage={saveMessage}
          />
        </Box>
      )}
    </Box>
  );
};

export default EditMessage;
