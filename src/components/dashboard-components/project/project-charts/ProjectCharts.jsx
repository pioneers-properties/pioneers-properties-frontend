import React from "react";
import ProjectsBarChart from "../projectsBarChart/ProjectsBarChart";
import ProjectsCircleChart from "../projectsCircleChart/ProjectsCircleChart";
import "../../ItemCharts.scss";
import { useTheme, Box } from "@mui/material";
import { tokens } from "../../../../theme";
import { useTranslation } from "react-i18next";



const ProjectCharts = ({projects})=> {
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
                    <ProjectsBarChart projects={projects} />
                    <ProjectsCircleChart projects={projects} />
                </Box>
            </Box>
    )
}
export default ProjectCharts;