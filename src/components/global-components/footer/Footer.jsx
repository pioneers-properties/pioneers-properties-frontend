import React from 'react';
import './footer.css';
import {Box} from '@mui/material';
import { useTranslation } from "react-i18next";
import { useTheme } from "@mui/material";
import { tokens } from "../../../theme";
import UsefullLinks from './UsefullLinks';
import HeadingContent from './heading-content/HeadingContent';
import ActiveLink from '../active-link/ActiveLink';



const Footer = ()=> {
    const theme = useTheme();
 	const colors = tokens(theme.palette.mode); 
        // Translation
	const { t, i18n, activeNav, setActiveNav } = useTranslation();
	return (
			<footer
			    style={{
					background: colors.grey[900],
				}}
				id="footer">
				<div className='footer__content'>
					<Box className="flex flex-row justify-around items-center"
					style={{
						direction: i18n.language === "en" ? "rtl" : "ltr",
					}}
					>
						<HeadingContent />
						<UsefullLinks />
					</Box>
					<hr />
					<Box className="footer__copyright flex flex-row justify-evenly items-center"
						style={{
							direction: i18n.language === "ar" ? "rtl" : "ltr",
						}}
					>
						<small> &copy; {new Date().getFullYear()} {t("homeContainer.websiteTitle")}</small>
						<ActiveLink
							clickHandling={() => setActiveNav("/privacy-policy")}
							classN={activeNav === "/privacy-policy" ? 'active global-Link' : 'global-Link'}
							href="/privacy-policy"
							obj={t("footer.privacyPolicy")}
						/>
					</Box>
				</div>
		</footer> 
	)
}
export default Footer;