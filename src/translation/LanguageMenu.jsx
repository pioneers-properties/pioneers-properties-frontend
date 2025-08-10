import React, { useState, useEffect, useMemo, useRef } from "react"; // Added useRef
import "./LanguageMenu.css";
import { tokens } from "../theme";
import { IconButton, useTheme, Box, Tooltip, Menu, MenuItem, Typography } from "@mui/material";
import { useTranslation } from "react-i18next"; // Use useTranslation hook
import unitedStates from "./assets/language-imgs/unitedStates.png";
import egyptStates from "./assets/language-imgs/egyptStates.png";
import franceFlag from "./assets/language-imgs/franceStates.png";
import germanyFlag from "./assets/language-imgs/germanyStates.png";
import chinaFlag from "./assets/language-imgs/chinaStates.png";
import { motion } from "framer-motion";
import { IconComponent } from "../components/global-components/header/IconComponent";
import { MdLanguage } from "react-icons/md";

// Define languages with their ISO codes and display names
const languagesConfig = [
  {
    id: 1,
    code: 'ar', // Correct ISO code for Arabic
    displayName: 'العربية', // Full display name for Arabic
    shortName: 'ع', // Short display name for Arabic
    dir: 'rtl',
    icon: egyptStates,
  },
  {
    id: 2,
    code: 'en', // Correct ISO code for English
    displayName: 'English',
    shortName: 'En',
    dir: 'ltr',
    icon: unitedStates,
  },
  {
    id: 3,
    code: 'fr', // Correct ISO code for French
    displayName: 'Français',
    shortName: 'Fr',
    dir: 'ltr',
    icon: franceFlag,
  },
  {
    id: 4,
    code: 'de', // Correct ISO code for German
    displayName: 'Deutsch',
    shortName: 'De',
    dir: 'ltr',
    icon: germanyFlag,
  },
  {
    id: 5,
    code: 'zh', // Correct ISO code for Chinese
    displayName: '中文',
    shortName: 'Zh',
    dir: 'ltr',
    icon: chinaFlag,
  },
];

const LanguageMenu = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  // Use useTranslation hook to get t and i18n instance
  const { t, i18n } = useTranslation();

  // Create a ref for the motion.div to pass to Tooltip's child
  const tooltipChildRef = useRef(null);

  // Memoize the current language code to use as a dependency for useEffect
  const currentLangCode = useMemo(() => i18n.language, [i18n.language]);

  // Effect to set initial document direction and language based on i18n's current language
  // This effect will also react to changes in i18n.language
  useEffect(() => {
    const selectedLang = languagesConfig.find(lang => lang.code === currentLangCode);
    if (selectedLang) {
      document.body.dir = selectedLang.dir;
      document.querySelector("html").lang = currentLangCode;
    }
  }, [currentLangCode]); // Depend on the memoized current language code

  const chooseLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    handleClose(); // Close menu after selection
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget); // Open menu
  };

  const handleClose = () => {
    setAnchorEl(null); // Close menu
  };

  return (
    <Box className="langs-select flex flex-row">
      <Tooltip title={t("language")} placement="bottom" arrow>
        {/* Pass the ref to the motion.div, which is the direct child of Tooltip */}
        <motion.div
          ref={tooltipChildRef} // <--- THIS IS THE FIX FOR THE WARNING
          onClick={handleClick}
          aria-controls={open ? 'language-menu' : undefined} // Unique ID for accessibility
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
          whileHover={{
            scale: 1.2,
            backdropFilter: "blur(3.5px)",
            webkitBackdropFilter: "blur(3.5px)",
            transition: {
              delay: 0.2,
              duration: 0.4,
            },
          }}
          style={{ cursor: 'pointer' }} // Indicate it's clickable
        >
          <IconButton size="small">
            <IconComponent icon={<MdLanguage />} />
          </IconButton>
        </motion.div>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'language-switcher-button', // Link menu to the button (consider adding id="language-switcher-button" to the IconButton)
        }}
        sx={{
          '& .MuiPaper-root': { // Use MuiPaper-root for the paper component
            backgroundColor: colors.grey[900],
            borderRadius: '8px', // Optional: Add some border radius
          },
        }}
      >
        {languagesConfig.map((language) => (
          <MenuItem
            key={language.code}
            onClick={() => chooseLanguage(language.code)}
            selected={i18n.language === language.code} // Use 'selected' prop for highlighting
            sx={{ // Use sx prop for styling MenuItem
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 15px", // Adjust padding
              '&.Mui-selected': { // Style for selected MenuItem
                backgroundColor: colors.primary[400],
                color: colors.grey[100],
                '&:hover': { // Ensure hover style is also applied to selected
                  backgroundColor: colors.primary[300],
                },
              },
              '&:hover': { // Hover style for all MenuItems
                backgroundColor: colors.grey[800],
              },
              color: colors.grey[300], // Default text color
            }}
          >
            <img
              src={language.icon}
              alt={`${language.displayName} flag`} // More descriptive alt text
              loading="lazy"
              style={{ width: "20px", height: "20px", marginRight: "10px" }} // Adjust margin
            />
            <Typography variant="body2"> {/* Use Typography for text */}
              {language.displayName} {/* Display full name in menu */}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default LanguageMenu;
