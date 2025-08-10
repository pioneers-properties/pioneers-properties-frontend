import React, { useContext } from 'react'
import { Context } from '../../../context/Context'
import { Link } from 'react-router-dom';
import './ContactSection.css'

const ContactSection = () => {
    const { t } = useContext(Context);
  return (
        <section id="contact" className="w-full bg-customColor text-white text-center py-14 px-6 mt-3">
            <h2 className="text-2xl font-semibold max-w-3xl mx-auto mb-6">
                {t("contactSection.head")}
            </h2>
            <Link to="/contact" className="contact-path inline-block text-customColor px-8 py-4 rounded-lg font-semibold transition">
                {t("contactSection.link")}
            </Link>
        </section>
  )
}

export default ContactSection