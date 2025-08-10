import React from "react";
import '../../../components/global-components/GlobalSection.css';
import PropertyContainer from "./PropertyContainer";
import {Box} from '@mui/material';
import { useTranslation } from "react-i18next";



function PropertiesOffers() {
    // Translation
    const { t } = useTranslation();
    return (
      <section className="content-section flex mt-3 flex-col items-center justify-center">
              <Box className="w-full flex flex-col items-center justify-center">
                <h2 className="text-xl font-extrabold text-center">{t("propertyShows.title")}</h2>
                <p className="text-center text-gray-400 text-sm mb-3 p-2">{t("propertyShows.propertyDesc")}</p>
              </Box>
                <PropertyContainer />
      </section>
    )
    };
export default PropertiesOffers;



