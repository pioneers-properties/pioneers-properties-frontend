import React, { useContext } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { MdOutlineShareLocation } from "react-icons/md";
import {Link} from "react-router-dom";
import {MdOutlineEmail} from 'react-icons/md';
import {BsWhatsapp} from 'react-icons/bs';
import { LiaPhoneVolumeSolid } from "react-icons/lia";
import { Context } from '../../../context/Context';


export const ContactOptionItem = ({
    flexOption,
    title,
    sub_title,
    emailTo,
    email,
    mobileTo,
    mobile,
    address,
    optionImage,
    locationTo,
}) => {
  // Use MUI's useMediaQuery to detect screen size
  const isMobile = useMediaQuery('(max-width:600px)');
  // App Context
  const { i18n } = useContext(Context);
  return (
      <Box 
        className={`option-item w-full`}
        style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : flexOption,
            justifyContent: 'space-around',
            alignItems: 'center',
            direction: i18n.language === 'en' ? 'ltr' : 'rtl',
          }}
        >
        <Box className="image-content flex justify-center items-center">
          <img className='p-3' src={optionImage} alt={optionImage} />
        </Box>
        <Box className="contacts-content flex flex-col justify-center items-center m-2">
          <h1 className="font-bold flex justify-center items-center mb-2 w-full">
            {title}
          </h1>
          <Box className="flex items-start flex-col w-full mb-2 p-2">
            <Link
              className='flex flex-row justify-center items-center mb-2'
              to={locationTo} 
              target="_blank">
              <span className='icon-container'><MdOutlineShareLocation /></span>
              <span className='contact-link'>
                {sub_title}
              </span>
            </Link>
            <Link
                className='flex flex-row justify-center items-center mb-2'
                to={emailTo} 
                target="_blank">
                <span className='icon-container'><MdOutlineEmail /></span>
                <span className='contact-link'>
                  {email}
                </span>
            </Link>
            <Link
                className='flex flex-row justify-center items-center mb-2'
                to={`https://wa.me/${mobile.replace(/[^0-9]/g, '')}`}
                target="_blank">
                <span className='icon-container'><BsWhatsapp /></span>
                <span className='contact-link'
                style={{
                  direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
                  textAlign: i18n.language === 'ar' ? 'right' : 'left',
                }}
                >
                  {mobile}
                </span>
            </Link>
            <Link
                className='flex flex-row justify-center items-center mb-2'
                to={mobileTo}
                target="_blank">
                <span className='icon-container'><LiaPhoneVolumeSolid /></span>
                <span className='contact-link'
                style={{
                  direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
                  textAlign: i18n.language === 'ar' ? 'right' : 'left',
                }}
                >
                  {mobile}
                </span>
            </Link>
          </Box>
            <p className="flex justify-center items-center">
                {address}
            </p>
        </Box>
      </Box>
  )
}