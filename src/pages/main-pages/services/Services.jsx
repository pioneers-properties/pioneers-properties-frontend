import React from 'react';
import './services.css';
import {Box} from '@mui/material';
import CarouselContainer from '../../../components/main-components/service-container/CarouselContainer';
import { useTranslation } from "react-i18next";
// import ServicesContainer from "../../../components/main-components/services-container/ServicesContainer";
import { TopSection } from '../../../components/global-components/top-section/TopSection';
import servicesImage from "../../../assets/services-image.jfif"
import BuyingSection from '../../../components/global-components/buying-section/BuyingSection';
import RentalSection from '../../../components/global-components/rental-section/RentalSection';
import InvestmentSection from '../../../components/global-components/investment-section/InvestmentSection';
import ContactSection from '../../../components/global-components/contact-section/ContactSection';

        

const Services = ()=>{
	// Translation
	const { t } = useTranslation();
        return (             
		<section className='content-section flex flex-col items-center justify-center'>
			<TopSection
				headLine={t("service.Services")}
				descriptionLine={t("service.descriptionLine")}
				Image={servicesImage}
			/>
			<Box className="mb-2 services-slider flex flex-col items-center justify-center w-full">
				<CarouselContainer />
			</Box>
			<BuyingSection />
			<RentalSection />
			<InvestmentSection />
			<ContactSection />
        </section> 
        )
}
export default Services;