import React, { useContext } from "react"
import './contact.css';
import 'react-toastify/dist/ReactToastify.css';
import {Box} from '@mui/material';
import { useTranslation } from "react-i18next";
import ContactForm from "../../../components/global-components/contact-form/ContactForm"
import { MapComponent } from "../../../components/main-components/map-component/MapComponent";
import { TopSection } from "../../../components/global-components/top-section/TopSection";
import contactImage from "../../../assets/contact-image.jpg"
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { ContactOptions } from "../../../components/main-components/contact-options/ContactOptions";
import { Context } from "../../../context/Context";


const Contact = ()=> {
		// Translation
		const { t } = useTranslation();
		// App Context
		const { colors } = useContext(Context);
        return (
            <section className='content-section flex flex-col items-center justify-center'>
				<TopSection
					headLine={t("contact.headLine")}
					descriptionLine={t("contact.descriptionLine")}
					Image={contactImage}
				/>
				<Box className="address-container w-full mt-2 flex flex-col items-center justify-center">
					<h2>{t("about.addressTitle")}</h2>
					<ContactOptions />
				</Box>
				<Box className="contacts-container mt-2 w-full flex flex-col items-center justify-center">
					<h2>{t("contact.getInTouch")}</h2>
					<Row 
						className="contacts-items-container p-3 w-full flex justify-center items-center"
						style={{ backgroundColor: colors.grey[900] }}
						>
						<Col 
							xs={12} 
							sm={12} 
							md={6} 
							lg={6}>
							<Box className="map-container">
								<MapComponent t={t} />
							</Box>
						</Col>
						<Col 
							xs={12} 
							sm={12} 
							md={6} 
							lg={6}>
							<ContactForm />
						</Col>
					</Row>
				</Box>
            </section> 
        )
}
export default Contact;