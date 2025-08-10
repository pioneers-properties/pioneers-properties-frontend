import React from "react";
import '../../../components/global-components/GlobalSection.css';
import ProjectContainer from "./ProjectContainer";
import {Box} from '@mui/material';
import { useTranslation } from "react-i18next";



function Projects() {
  // Translation
  const { t } = useTranslation();
    return (
      <section className="content-section flex mt-3 flex-col items-center justify-center">
              <Box className="w-full flex flex-col items-center justify-center">
                <h2 className="text-xl font-extrabold text-center">{t("project.title")}</h2>
                <p className="text-center text-gray-400 text-sm mb-3 p-2">{t("project.projectDesc")}</p>
              </Box>
                <ProjectContainer />
      </section>
    )
    };
export default Projects;



