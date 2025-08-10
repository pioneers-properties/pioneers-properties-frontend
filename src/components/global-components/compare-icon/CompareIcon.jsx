import React, { useContext } from 'react';
import { Badge, Box, IconButton, Tooltip } from '@mui/material';
import { CgArrowsExchange } from "react-icons/cg";
import { motion } from "framer-motion";
import { IconComponent } from '../IconComponent';
import { Context } from '../../../context/Context';

const CompareIcon = () => {
  // App Context
  const { 
    i18n,
    userPropertyCompares, 
    userProjectCompares, 
    setOpenCmp, 
    colors, 
    t 
  } = useContext(Context);

  return (
    <Box 
      className="fixed top-60 z-50"
      style={{
        right: i18n.language === 'en' ? "5px" : "", 
        left: i18n.language === 'ar' ? "5px" : "", 
        cursor: "pointer"
      }} 
    >
      {/* Compare Icon */}
      {userPropertyCompares.length + userProjectCompares.length > 0 && (
      <Badge
        onClick={() => setOpenCmp((prev) => !prev)}
        badgeContent={userPropertyCompares.length + userProjectCompares.length}
        sx={{
          '& .MuiBadge-dot': {
            backgroundColor: "#d4af37", // Set the badge background color to green
            marginRight: "60px",
          },
          '& .MuiBadge-standard': {
            backgroundColor: "#d4af37", // Ensure the standard badge background is green
            color: 'white', // Optional: Set text color to white for better contrast
            marginRight: "15px",
            marginTop: "-2px",
          },
        }}
      >
        <Tooltip title={t("homeContainer.compare")} placement={i18n.language === 'en' ? "left" : "right"} arrow>
          <motion.div
            style={{
              backgroundColor: colors.grey[800],
              borderRadius: "50%",
            }}
            whileHover={{
              scale: 1.2,
              backdropFilter: "blur(3.5px)",
              webkitBackdropFilter: "blur(3.5px)",
              transition: {
                delay: 0.2,
                duration: 0.4,
              },
            }}
          >
            <IconButton size="small" aria-haspopup="true">
              <IconComponent icon={<CgArrowsExchange fontSize={20} />} />
            </IconButton>
          </motion.div>
        </Tooltip>
      </Badge>
      )}
    </Box>
  );
}

export default CompareIcon;
