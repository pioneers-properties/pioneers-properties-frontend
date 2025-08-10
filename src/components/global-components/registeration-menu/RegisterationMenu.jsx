import React, { useCallback, useContext, useEffect, useRef } from "react";
import { Box } from "@mui/material";
import { Context } from "../../../context/Context";
import RegisterationContainer from "../registeration-container/RegisterationContainer";
import { MdClose } from "react-icons/md";
import "./RegisterationMenu.css";
import RegisterCover from "../register-cover/RegisterCover";
import RegisterationTabs from "../registeration-tabs/RegisterationTabs";

export const RegisterationMenu = () => {
  const {
    i18n,
    colors,
    toggleTab,
    anchorRegister, 
    setAnchorRegister,
    joinState,
  } = useContext(Context);
  
  const modalStyle = {
    boxShadow: "0 2px 16px rgba(0,0,0,0.15)",
    background: colors.grey[900],
  };

  const direction = i18n.language === 'ar' ? 'rtl' : 'ltr';
  const menuRef = useRef(null); // Create a ref for the modal

  useEffect(() => {
    const closedTime = localStorage.getItem('registerationClosedTime');
    const currentTime = new Date().getTime();

    if (!closedTime || (currentTime - closedTime > 1 * 60 * 60 * 1000)) {
      const timer = setTimeout(() => {
        setAnchorRegister(true);
        toggleTab("signUp");
      }, 50000); // Show after 50 seconds

      return () => clearTimeout(timer);
    }
  }, [setAnchorRegister, toggleTab]);

  const handleClose = useCallback(() => {
    setAnchorRegister(false);
    localStorage.setItem("registerationClosedTime", new Date().getTime());

    // Set a timeout to reopen the modal after 20 seconds
    setTimeout(() => {
      setAnchorRegister(true);
      toggleTab("signUp");
    }, 50000); // 50 seconds
  }, [setAnchorRegister, toggleTab]);

  return (
    <>
      {
        anchorRegister && joinState && (
          <Box className="relative flex justify-center items-center w-full">
            <Box 
              ref={menuRef} // Attach the ref to the modal
              className="fixed registeration-menu flex flex-col w-full"
              dir={direction}
              sx={modalStyle}
            >
              <button 
                className={`close-icon flex justify-center items-center m-2 hover:text-customColor p-1 transition-colors duration-200 mb-2`}
                style={{
                  borderRadius: "50%",
                  border: "1px solid var(--color-primary)",
                  width: "30px",
                  height: "30px",
                  background: "transparent", // Make the button background transparent
                  cursor: "pointer", // Change cursor to pointer
                }}
                onClick={handleClose}
              >
                <MdClose />
              </button>
              <RegisterationTabs />
              <Box className="registeration-menu-content flex justify-around items-center w-full my-2"
                style={{ direction: i18n.language === 'en' ? 'ltr' : 'ltr' }}
              >
                <RegisterCover />
                <RegisterationContainer />
              </Box>
            </Box>
          </Box>
        )
      }
    </>
  );
};

export default RegisterationMenu;
