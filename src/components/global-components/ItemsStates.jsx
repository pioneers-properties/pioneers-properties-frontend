import React from 'react';
import { useTheme, Box } from "@mui/material";
import { tokens } from "../../theme";
import { t } from 'i18next';

const ItemsStates = ({numState, categoryState}) => {
    // Theme Colors Mode
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
  return (
        <Box 
            style={{
            color: colors.grey[500],
            }}
            className="items-states mb-2 w-full flex flex-row justify-around">
            <span>{categoryState}</span>
            <Box className="count-content flex flex-row items-center justify-evenly">
                <span>{t("projectsNumber")}</span> 
                {numState ?
                <span className="mx-3" 
                    style={{
                    color: colors.grey[500],
                    }}> {numState} 
                </span>
                : <span 
                    style={{
                        background: colors.primary[100],
                    }}
                    className="animate-pulse skeleton-num"></span>}
            </Box>
        </Box>
  )
}

export default ItemsStates
