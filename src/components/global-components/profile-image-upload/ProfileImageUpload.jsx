import React from "react";
import { Box, Tooltip } from "@mui/material";
import imageUpload from "../../../assets/profile.png";
import { useSelector } from "react-redux";

const ProfileImageUpload = ({
  imagePreview,
  handleImageChange,
  colors,
  inputId = "image-upload",
  title,
}) => {
  // Auth State Select
  const { user } = useSelector((state) => state.auth);

  return (
    <Box className="flex flex-col items-center mb-3">
      <input
        type="file"
        name="image"
        accept="image/*"
        onChange={handleImageChange}
        id={inputId}
        style={{
          position: "absolute",
          display: "none",
        }}
      />
      <label htmlFor={inputId} style={{ cursor: "pointer" }}>
        <Box
          style={{
            position: "relative",
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            overflow: "hidden",
            border: `2px solid ${colors?.grey?.[700] || "#ccc"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Tooltip title={title} placement="top" arrow={true}>
            <img
              src={imagePreview === null ? user?.photo || imageUpload : imagePreview}
              alt="Profile"
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                zIndex: imageUpload ? 3 : 0,
              }}
            />
          </Tooltip>
        </Box>
      </label>
    </Box>
  );
};

export default ProfileImageUpload;