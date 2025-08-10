import React, { useContext } from 'react'
import { Badge, IconButton, Tooltip } from '@mui/material'
import { Context } from '../../../../context/Context'
import { CiHeart } from "react-icons/ci";
import { IconComponent } from '../IconComponent';
import { motion } from "framer-motion";


const FavoriteIcon = () => {
    // App Context
    const { 
        userPropertyFavorites,
        userProjectFavorites,
        setOpenFav, 
        colors, 
        t 
      } = useContext(Context)
  return (
      <Badge
        style={{
          color: colors.grey[500],
        }}
        onClick={() => setOpenFav((prev) => !prev)}
        badgeContent={userPropertyFavorites.length + userProjectFavorites.length}
        sx={{
          '& .MuiBadge-dot': {
            backgroundColor: "#d4af37", // Set the badge background color to green
            marginRight: "60px",
          },
          '& .MuiBadge-standard': {
            backgroundColor: "#d4af37", // Ensure the standard badge background is green
            color: 'white', // Optional: Set text color to white for better contrast
            marginRight: "23px",
          },
        }}
      >
        <Tooltip title={t("homeContainer.favorite")} placement="bottom" arrow>
          <motion.div
              whileHover={{
                scale: 1.2,
                backdropFilter: "blur(3.5px)",
                webkitBackdropFilter: "blur(3.5px)",
                transition: {
                  delay: 0.2,
                  duration: 0.4,
                },
          }}>
          <IconButton size="small" aria-haspopup="true">
          <IconComponent
              icon={<CiHeart />} />
          </IconButton>
          </motion.div>
        </Tooltip>
      </Badge>
  )
}

export default FavoriteIcon
