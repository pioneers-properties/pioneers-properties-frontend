import React, { useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { Context } from '../../context/Context';

const CheckEmail = () => {
    // App Contexe
    const { t, isLTR } = useContext(Context);
    const location = useLocation();
    const email = location.state?.email; // Retrieve email from location state

  return (
    <div className='check-email-container w-full flex flex-col items-center justify-center h-80 p-4'
        style={{ direction: isLTR ? "ltr" : "rtl"}}
    >
      <h1 className='font-bold'>{t("registerForm.checkEmail")}</h1>
      <div className='email-content mt-2 flex flex-row items-center justify-evenly w-full'>
        {email && (
          <p className='text-xl font-semibold'>{t("registerForm.yourEmail")}: </p>
        )}
        <a href={`https://mail.google.com`} className='contact-link' target="_blank" rel="noopener noreferrer">
          <strong>{email}</strong>
        </a>
      </div>
      <p className='mt-2 font-semibold text-xl'>{t("ThankPatience")}</p>
    </div>
  );
};

export default CheckEmail;
