import React, { useContext } from 'react';
import { Box } from '@mui/material';
import { ContactButton } from './ContactButton';
import { FaWhatsapp } from "react-icons/fa";
import { Context } from '../../../context/Context';

// Translation dictionary
const translations = {
  en: {
    whatsapp: "WhatsApp",
  },
  ar: {
    whatsapp: "واتساب",
  },
  de: {
    whatsapp: "WhatsApp",
  },
  fr: {
    whatsapp: "WhatsApp",
  },
  zh: {
    whatsapp: "WhatsApp",
  },
};

const FeaturedItemsContacts = ({ item }) => {
  const { user, isLTR, i18n } = useContext(Context); // Assuming i18n.language is provided in context

  // Always ensure item.user exists and has email/phone
  const safeUser  = item && item.user
    ? item.user
    : { email: '', phone: '' };

  const creatorPhone = safeUser.phone || '';
  const whatsappNumber = creatorPhone ? creatorPhone.replace(/[^0-9]/g, '') : '';

  // Contact info should be shown only if the user
  const phone = "+971585520503";

  // Only show real contact info if the LOGGED-IN user is superadmin
  const isLoggedSuperAdmin = user && (user.role === 'superadmin' || user.role === 'admin' || user.role === 'author' || user.role === 'agent' || user.role === 'seller');

  const displayWhatsapp = isLoggedSuperAdmin
    ? `https://wa.me/${whatsappNumber}?text=Hi, I am interested in ${item.name}`
    : `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=Hi, I am interested in ${item.name}`;

  // Build contact items
  const contactItems = [
    {
      id: 1,
      title: translations[i18n.language]?.whatsapp || translations.en.whatsapp,
      link: displayWhatsapp,
      icon: <FaWhatsapp />,
      tooltipTitile: phone,
    },
  ];

  return (
    <Box>
      {contactItems.map(item =>
        item.link !== "#" ? (
          <ContactButton
            key={item.id}
            title={item.title}
            tooltipTitile={item.tooltipTitile}
            icon={item.icon}
            link={item.link}
            isLTR={isLTR}
          />
        ) : (
          <span key={item.id} className="text-gray-400 text-xs">#</span>
        )
      )}
    </Box>
  );
};

export default FeaturedItemsContacts;
