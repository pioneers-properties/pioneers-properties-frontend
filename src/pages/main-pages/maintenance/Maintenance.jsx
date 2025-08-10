import React from 'react';
import MaintenanceImg from "../../../assets/maintenance.gif";
import './Maintenance.css';
import {useTheme} from '@mui/material';
import { tokens } from "../../../theme";
import { t } from 'i18next';

const Maintenance = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <section 
      className='content-section maintenance w-full h-full flex flex-col justify-center items-center'
      style={{
        background: colors.grey[900],
      }}
      >
      <img src={MaintenanceImg} alt='maintenance' className='maintenance-image' />
      <p 
        style={{
          color: colors.grey[500],
        }}
        className='maintenance-message'>{t("maintenanceMode")}</p>
    </section>
  );
}

export default Maintenance;