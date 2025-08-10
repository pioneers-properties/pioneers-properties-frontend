import React, {useContext} from 'react';
import { useTheme, Tooltip, Box } from "@mui/material";
import { ColorModeContext } from "../../theme";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import { tokens } from "../../theme";
import { t } from 'i18next';
import { Context } from '../../context/Context';



export const ThemeModeIcon = () => 
{

    // App Context
    const {i18n} = useContext(Context);
    const colorMode = useContext(ColorModeContext);
    // Theme Colors Mode
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
         
  return (
    <Box 
      style= {{
        position: 'fixed',
        zIndex: 98,
        bottom: "50px",
        background: "var(--color-primary)",
        border: `1px dashed` + colors.grey[900],
        padding: "9px",
        borderRadius: "50%",
        transition: "var(--transition)",
        left: i18n.language === 'en' ? '20px' : 'unset',
        right: i18n.language === 'ar' ? '20px' : 'unset',
      }}>
      <Tooltip title={t("toggleMode")} placement="top" arrow>
          <Box
            className="cursor-pointer"
              onClick={colorMode.toggleColorMode}>
            {theme.palette.mode === "dark" ? (
              <DarkModeOutlinedIcon 
              size={18}
              style={{
                      color: colors.grey[900],
                    }}
              />
            ) : (
              <LightModeOutlinedIcon
              size={18}
              style={{
                      color: colors.grey[900],
                    }}
              />
            )}
          </Box>
      </Tooltip>
    </Box>
  )
}
