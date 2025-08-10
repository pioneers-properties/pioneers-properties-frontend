import React from "react";
import '../../../components/global-components/GlobalSection.css';
import BlogContainer from "./BlogContainer";
import {Box} from '@mui/material';
import { useTranslation } from "react-i18next";



function Blog() {
	// Translation
	const { t } = useTranslation();
    return (
      <section className="mt-2 content-section flex flex-col items-center justify-center">
              <Box className="w-full flex flex-col items-center justify-center">
                <h2>{t("blog.blogs")}</h2>
                <p className="text-center text-gray-400 text-sm mb-3 p-2">{t("blog.theBlogPara")}</p>
              </Box>
                <BlogContainer />
      </section>
    )
    };
export default Blog;



