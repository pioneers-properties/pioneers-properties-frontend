import React, { useContext, useState, useCallback } from "react";
import { tokens } from "../../../theme";
import { IconButton, Tooltip, useTheme, Drawer, List, ListItem } from "@mui/material";
import Box from "@mui/material/Box";
import shortenText from "../shortenText";
import ActiveLink from "../active-link/ActiveLink";
import { Context } from "../../../context/Context";
import { motion } from "framer-motion";
import { HiBars3CenterLeft } from "react-icons/hi2";
import { IconComponent } from "./IconComponent";

const HeaderDropdownItems = () => {
  const [open, setOpen] = useState(false); // State to manage sidebar open/close
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  // App Context
  const { i18n, activeNav, setActiveNav, mainLinks } = useContext(Context);


  // Memoize the handleClick function to avoid re-creating it on every render
  const handleClick = useCallback(() => {
    setOpen(true); // Open sidebar
  }, []);

  // Memoize the handleClose function to avoid re-creating it on every render
  const handleClose = useCallback(() => {
    setOpen(false); // Close sidebar
  }, []);

  return (
    <Box className="select-page">
      <Tooltip title={i18n.t("pages")} placement="bottom" arrow>
        <motion.div
          onClick={handleClick}    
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
            <IconComponent icon={<HiBars3CenterLeft />} />
          </IconButton>
        </motion.div>
      </Tooltip>

      <Drawer
        anchor="left"
        open={open}
        onClose={handleClose}
        sx={{
          "& .MuiDrawer-paper": {
            backgroundColor: colors.grey[900],
            color: colors.grey[500],
            width: 250, // Set the width of the sidebar
          },
        }}
      >
        <List>
          {mainLinks.map((item, index) => (
            <ListItem
              key={index}
              onClick={handleClose}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "10px",
              }}
            >
              <ActiveLink
                clickHandling={() => {
                  setActiveNav(item.href);
                }}
                classN={
                  activeNav === item.href ? "active global-Link" : "global-Link"
                }
                href={item.href}
                obj={shortenText(item.title, 16)}
              />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  );
};

export default HeaderDropdownItems;
