import React from "react";
import VideosBarChart from "../videosBarChart/VideosBarChart";
import VideosCircleChart from "../videosCircleChart/VideosCircleChart";
import "../../ItemCharts.scss";
import { useTheme, Box } from "@mui/material";
import { tokens } from "../../../../theme";
import { useTranslation } from "react-i18next";



const VideoCharts = ({videos})=> {
    // Translation
    const { t } = useTranslation();
    // Theme Colors Mode
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    return(
            <Box className="item-statistics flex flex-col">
                <h3
                    className="mb-3"
                    style={{
                        color: colors.grey[500],
                    }}>{t("dashboard.statistics")}</h3>
                <Box className="itemsCharts flex justify-center items-center">
                    <VideosBarChart videos={videos} />
                    <VideosCircleChart videos={videos} />
                </Box>
            </Box>
    )
}
export default VideoCharts;