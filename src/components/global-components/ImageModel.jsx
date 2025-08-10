import { Box } from '@mui/material';
import React from 'react';

const ImageModel = ({ zoomedImage, closeZoomedImage }) => {
    return (
            <Box
                className="zoomed-image-modal"
                style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
                }}
            >
                <div className='w-1/2'>
                    <img
                        className="zoomed-image"
                        src={zoomedImage}
                        alt="Zoomed"
                        style={{ cursor: "pointer" }}
                    />
                </div>
                <button
                style={{
                    color: "var(--color-primary)",
                    border: "1px solid var(--color-primary)",
                    borderRadius: "50%",
                    width: "30px",
                    height: "30px",
                    position: "fixed",
                    top: "20px",
                    right: "20px",
                    zIndex: 1001,
                }}
                onClick={closeZoomedImage}
                >
                X
                </button>
            </Box>
    );
}
export default ImageModel
