import React, { useContext } from 'react';
import { Box, Typography } from '@mui/material';
import { Context } from '../../../context/Context';

const AddressComponent = ({ item, colors }) => {
  const { t, isLTR } = useContext(Context);


  

  return (
    <div className="p-6 w-full mx-auto" id="address"
    style={{ 
      direction: isLTR ? 'ltr' : 'rtl',
    }}
    >
      <p 
        className="mb-4 pb-6 item-font w-full flex justify-start items-center"
        style={{
          borderBottom: `1px solid ${colors.grey[400]}`,
        }}
      >
        {t("itemDetails.address")}
      </p>

      <Box 
        className="mb-2 flex flex-row justify-between items-center pb-1 item-font"
        sx={{
          borderBottom: `1px solid ${colors.grey[400]}`,
        }}>
        <Typography variant="subtitle1">{t("itemDetails.city")}</Typography>
        <Typography variant="body1">{t("itemDetails.dubai")}</Typography>
      </Box>

      {item?.area ? (
        <div 
          className="mb-2 flex flex-row justify-between items-center pb-1"
          style={{
            borderBottom: `1px solid ${colors.grey[400]}`,
          }}
        >
            <>
              <Typography variant="subtitle1">{t("itemDetails.area")}</Typography>
              <Typography variant="body1">
                {item?.area}
              </Typography>
            </>
        </div>
        )
      : null}

      <Box 
        className="mb-2 flex flex-row justify-between items-center pb-1"
        sx={{
          borderBottom: `1px solid ${colors.grey[400]}`,
        }}
      >
        <Typography variant="subtitle1">{t("itemDetails.country")}</Typography>
        <Typography variant="body1">{t("itemDetails.unitedArabEmirates")}</Typography>
      </Box>
    </div>
  );
};

export default AddressComponent;
