import './AboutContainer.css';
import { useTranslation } from "react-i18next";
import { Box } from '@mui/material';
import aboutImage from "../../../assets/about-image.jfif"
import { ProgressbarContainer } from '../progressbar-container/ProgressbarContainer';
import { CustomersImpressions } from '../customers-impressions/CustomersImpressions';
import { TopSection } from '../../global-components/top-section/TopSection';

const AboutContainer = ()=> {
		// Translation
		const { t, i18n } = useTranslation();
        return (
            <Box className='about__container w-full flex flex-col'>
				<TopSection 
					headLine={t("about.headLine")}
					descriptionLine={t("about.descriptionLine")}
					Image={aboutImage}
				/>
				<Box className="bottom-section"
					style={{ 
						direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
					}}
				>
					<Box className="description__container w-full p-3">
						<p
						style={{
							borderRight: i18n.language === 'ar' ? `2px solid var(--color-primary)` : 'none',
							borderLeft: i18n.language === 'en' ? `2px solid var(--color-primary)` : 'none',
						}}
					dangerouslySetInnerHTML={{ __html: t("about.descriptionMore") }} />
					</Box>
					<Box className="progressbar_container w-full">
						<ProgressbarContainer />
					</Box>
					<Box className="customers-impressions-container flex flex-col items-start justify-start w-full mt-4 p-3">
						<CustomersImpressions />
					</Box>
					<Box className="p-3 address-container w-full flex flex-col items-start justify-center">
						<h2>{t("about.addressTitle")}</h2>
						<Box className="address-details">
							<p className='p-3'>{t("about.addressDescription")}</p>
						</Box>
					</Box>
				</Box>
            </Box> 
        )
}
export default AboutContainer;