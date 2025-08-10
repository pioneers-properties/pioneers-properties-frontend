import React, { useState } from 'react';
import { Box } from '@mui/material';
import { MdClose } from 'react-icons/md';
import "./FloorPlanImageContent.css";



const PropertyFloorPlanImageContent = ({
    item,
    open
}) => {

    // showing of main image state
    const [isFullScreen, setIsFullScreen] = useState(false);
    //  function to show main image
    const handleMainImageClick = () => {
        setIsFullScreen(true);
    };

    // function to close slide image
    const handleClose = () => {
        setIsFullScreen(false);
    };
  return (
    <Box className={`floor-plan-image-content ${open ? "floor-plan-image-active" : "floor-plan-image-unactive"}`}>
        {
            item.floorPlanImage ? (
            <img
                src={item.floorPlanImage.filePath}
                alt={item.floorPlanImage.fileName}
                style={{
                    cursor: "pointer"
                }}
                onClick={handleMainImageClick} 
            />
            ) : null
          }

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
                    }}
                    className="p-4 flex justify-center items-center">
                    <img
                        className="zoomed-image"
                        src={item.floorPlanImage.filePath}
                        alt={item.floorPlanImage.fileName}
                    />
                    <button
                        onClick={handleClose}
                        className="close-icon flex items-center justify-center cursor-pointer"
                        style={{
                            color: "var(--color-primary)",
                            border: "1px solid var(--color-primary)",
                            borderRadius: "50%",
                            width: "25px",
                            height: "25px",
                            position: "fixed",
                            top: "2px",
                            right: "2px",
                            zIndex: 1001,
                        }}>
                        <MdClose />
                    </button>
                </div>
            )}
      </Box>
  )
}

export default PropertyFloorPlanImageContent