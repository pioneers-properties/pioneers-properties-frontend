import React from 'react';
import VideosContainer from './VideosContainer';
import {Box} from '@mui/material';
import { useTranslation } from "react-i18next";


 const Videos = () => {
	// Translation
	const { t } = useTranslation();
  return (
          <section className="content-section mt-2 flex flex-col items-center justify-center">
              <Box className="w-full flex flex-col items-center justify-center">
                <h2>{t("video.title")}</h2>
                <p className="text-center text-gray-400 text-sm mb-3 p-2">{t("video.videoDesc")}</p>
              </Box>
              <VideosContainer />
          </section>
  )
}
export default Videos;
