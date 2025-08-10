import React from 'react';
import './CustomersImpressions.css';
import { useTranslation } from "react-i18next";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { RiServiceLine } from "react-icons/ri";
import { MdOutlinePeopleAlt } from "react-icons/md";
import { FaRegLightbulb } from "react-icons/fa";
import { RiCommunityFill } from "react-icons/ri";
import { Box } from '@mui/material';

export const CustomersImpressions = () => {
  const { t } = useTranslation();

  return (
    <>
      <h2>{t("customersImpressions.title")}</h2>
      <p>{t("customersImpressions.intro")}</p>
      <ul className="customers-impressions-list">
        <li>
            <Box className="impression-item flex flex-col items-center justify-center">
                <RiServiceLine className="icon" />
                <h3>{t("customersImpressions.serviceTitle")}</h3>
            </Box>
          <p>{t("customersImpressions.serviceText")}</p>
        </li>
        <li>
            <Box className="impression-item flex flex-col items-center justify-center">
                <FaRegLightbulb className="icon" />
                <h3>{t("customersImpressions.qualityTitle")}</h3>
            </Box>
          <p>{t("customersImpressions.qualityText")}</p>
        </li>
        <li>
            <Box className="impression-item flex flex-col items-center justify-center">
                <VscWorkspaceTrusted className="icon" />
                <h3>{t("customersImpressions.trustTitle")}</h3>
            </Box>
          <p>{t("customersImpressions.trustText")}</p>
        </li>
        <li>
            <Box className="impression-item flex flex-col items-center justify-center">
                <MdOutlinePeopleAlt className="icon" />
                <h3>{t("customersImpressions.innovativeTitle")}</h3>
            </Box>
          <p>{t("customersImpressions.innovativeText")}</p>
        </li>
        <li>
            <Box className="impression-item flex flex-col items-center justify-center">
                <RiCommunityFill className="icon" />
                <h3>{t("customersImpressions.communityTitle")}</h3>
            </Box>
          <p>{t("customersImpressions.communityText")}</p>
        </li>
      </ul>
    </>
  );
};