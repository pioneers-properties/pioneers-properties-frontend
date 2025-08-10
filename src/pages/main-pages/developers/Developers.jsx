import React from "react";
import '../../../components/global-components/GlobalSection.css';
import {Box} from '@mui/material';
import { useTranslation } from "react-i18next";
import DeveloperContainer from "./DeveloperContainer";



function Developers() {
	// Translation
	const { t } = useTranslation();
    return (
      <section className="content-section flex mt-3 flex-col items-center justify-center">
              <Box className="w-full flex flex-col items-center justify-center">
                <h2 className="text-xl font-extrabold text-center">{t("developer.title")}</h2>
                <p className="text-center text-gray-400 text-sm mb-3 p-2">{t("developer.developerDesc")}</p>
              </Box>
                <DeveloperContainer />
      </section>
    )
    };
export default Developers;



