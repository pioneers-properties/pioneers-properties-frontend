import React from 'react'
import registerImage from "../../../assets/contact-option-weman.jpg"
import { Box } from '@mui/material'


const RegisterCover = () => {
  return (
            <Box
                className="register-cover p-1 flex items-center justify-center"
                style={{
                    borderRadius: "5px",
                    overflow: "hidden",
                    pointerEvents: "none",
                }}
                >
                <img
                    src={registerImage}
                    alt="register cover"
                    style={{
                    width: "90%",
                    height: "auto",
                    objectFit: "cover",
                    objectPosition: "center",
                    borderRadius: "5px",
                    display: "block",
                    }}
                    className="hidden sm:block"
                />
            </Box>
  )
}

export default RegisterCover