import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { tokens } from "../../../theme";
import { Box, useTheme } from "@mui/material";

const ContactForm = () => {
  // Theme Colors Mode
  const theme = useTheme()
  const colors = tokens(theme.palette.mode);
  // Translation
  const { t, i18n } = useTranslation();

  // State for form fields
  const [formData, setFormData] = useState({
    message: t("contact.deualtMessage"),
  });
  // "Send Email" Function
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_b3bl4jf', 'template_4iix1i6', e.target, 'TB3jdTHYanqsiC78x')
      .then((result) => {
        toast("The message has been sent successfully");
        console.log(result.text);
      }, (error) => {
        toast(error);
        console.log(error.text);
      });
    e.target.reset();
  };

  // Update message when language changes
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      message: t("contact.deualtMessage"),
    }));
  }, [t]);

    // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <form className="contact-form wow fadeInUp" onSubmit={sendEmail}>
      {/* Full Name */}
      {
          <style>
              {`
                  select:focus {
                      color: ${colors.grey[500]};
                  }
              `}
          </style>
      }
      <Box className="mt-3 w-full flex flex-col items-center">
        <input
          style={{ backgroundColor: colors.grey[900],
            direction: i18n.language === 'en' ? 'ltr' : 'rtl',
           }}
          type="text"
          name="name"
          placeholder={t("contact.fullNamePlaceholder")}
          required
          autoComplete="off"
        />
      </Box>
      {/* Email */}
      <Box className="mt-3 w-full flex flex-col items-center">
        <input
          style={{ backgroundColor: colors.grey[900],
            direction: i18n.language === 'en' ? 'ltr' : 'rtl',
           }}
          type="email"
          name="email"
          placeholder={t("contact.emailPlaceholder")}
          required
          autoComplete="off"
        />
      </Box>
      {/* Phone Number */}
      <Box className="mt-3 w-full flex flex-col items-center">
        <input
          style={{ backgroundColor: colors.grey[900],
            direction: i18n.language === 'en' ? 'ltr' : 'rtl',
           }}
          type="tel"
          name="phoneNumber"
          placeholder={t("contact.phoneNumberPlaceholder")}
          required
          autoComplete="off"
        />
      </Box>
      {/* Select Role */}
      <Box className="mt-3 w-full flex flex-col items-center">
        <select
          className="text-gray-400 w-full"
          style={{ 
            backgroundColor: colors.grey[900],
            direction: i18n.language === 'en' ? 'ltr' : 'rtl',
           }}
          name="selectRole"
          required
          autoComplete="off"
        >
          <option value="">{t("contact.selectRole")}</option>
          <option value={t("contact.buyer")}>{t("contact.buyer")}</option>
          <option value={t("contact.seller")}>{t("contact.seller")}</option>
          <option value={t("contact.agent")}>{t("contact.agent")}</option>
          <option value={t("contact.individual")}>{t("contact.individual")}</option>
          <option value={t("contact.other")}>{t("contact.other")}</option>
        </select>
      </Box>
      <Box className="mt-3 w-full flex flex-col items-center">
        <textarea
          style={{ backgroundColor: colors.grey[900],
            direction: i18n.language === 'en' ? 'ltr' : 'rtl',
           }}
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="4"
          placeholder={t("contact.messagePlaceholder")}
          required
          autoComplete="off"
        />
      </Box>
      <Box className="mt-2 flex flex-row justify-center items-center"
      style={{ direction: i18n.language === 'en' ? 'ltr' : 'rtl' }}
      >
          <input
              name="whatsAppOption"
              type="checkbox"
              id="whatsAppOption"
              value={t("contact.allowedWhatsAppOption")}
              style={{ backgroundColor: colors.grey[900],
                direction: i18n.language === 'en' ? 'ltr' : 'rtl',
               }}
              autoComplete="off"
          />
          <label className="mx-1" htmlFor="whatsAppOption">{t("contact.whatsAppOption")}</label>
      </Box>
      {/* Submit Button */}
      <button
        className="btn btn-primary mt-3"
        id='submit'
        type="submit"
      >
        {t("contact.sendMessage")}
      </button>
      <ToastContainer />
    </form>
  );
};

export default ContactForm;