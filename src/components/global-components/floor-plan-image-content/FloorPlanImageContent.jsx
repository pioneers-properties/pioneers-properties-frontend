// FloorPlanImageContent.jsx
import React, { useState } from "react";
import { Box } from "@mui/material";
import { MdClose } from "react-icons/md";
import "./FloorPlanImageContent.css";

const FloorPlanImageContent = ({ floorPlanImage, label }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const handleMainImageClick = () => {
    setIsFullScreen(true);
  };

  const handleClose = () => {
    setIsFullScreen(false);
  };

  return (
    <Box className="floor-plan-image-content flex justify-center items-center">
      {floorPlanImage ? (
        <img
            className="transition-transform duration-300 hover:scale-105"
            src={floorPlanImage.filePath}
            alt={`${label} floor plan`}
            style={{ maxWidth: "50%", marginTop: 8, borderRadius: 4, cursor: "pointer" }}
            onClick={handleMainImageClick}
        />
      ) : null}

      {/* Full-Screen Modal */}
      {isFullScreen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            zIndex: 1000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: 10,
          }}
        >
          <img
            className="zoomed-image transition-transform duration-300 hover:scale-105"
            src={floorPlanImage.filePath}
            alt={`${label} floor plan`}
            style={{ height: "auto", maxWidth: "80vw", borderRadius: 8 }}
          />
          <button
            onClick={handleClose}
            className="close-icon"
            style={{
              color: "var(--color-primary)",
              border: "1px solid var(--color-primary)",
              borderRadius: "50%",
              width: 20,
              height: 20,
              position: "fixed",
              top: 10,
              right: 10,
              cursor: "pointer",
              background: "transparent",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1001,
            }}
            aria-label="Close full screen image"
          >
            <MdClose size={24} />
          </button>
        </div>
      )}
    </Box>
  );
};

export default FloorPlanImageContent;
