import React, { useEffect, useRef, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from "react-i18next";
import contactItems from '../../../data/contactItems';
import { ContactOptionItem } from '../contact-option-item/ContactOptionItem';
import { Context } from '../../../context/Context';

export const ContactOptions = () => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);
  const { colors } = useContext(Context);
  const { i18n } = useTranslation();

  const Items = contactItems.map(item => ({
    id: item.id,
    title: item.title[i18n.language] || item.title.en, // Fallback to English
    sub_title: item.sub_title[i18n.language] || item.sub_title.en, // Fallback to English
    email: item.email,
    emailTo: item.emailTo,
    mobile: item.mobile,
    mobileTo: item.mobileTo,
    address: item.address[i18n.language] || item.address.en, // Fallback to English
    optionImage: item.optionImage,
    locationTo: item.locationTo,
    flexOption: item.flexOption
  }));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="contact-options-container p-3 flex flex-col w-full"
      style={{ backgroundColor: colors.grey[900] }}>
      {Items.map((item) => (
        <ContactOptionItem 
          key={item.id}
          flexOption={item.flexOption}
          optionImage={item.optionImage}
          title={item.title}
          sub_title={item.sub_title}
          emailTo={item.emailTo}
          email={item.email}
          mobileTo={item.mobileTo}
          mobile={item.mobile}
          address={item.address}
          locationTo={item.locationTo}
        />
      ))}
    </motion.div>
  );
}
