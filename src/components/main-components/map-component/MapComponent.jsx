import React from 'react'
import { Box } from '@mui/material'

export const MapComponent = ({t}) => {
  return (
    <Box
      className='map-component  mt-3 w-full h-[400px] flex flex-col items-center justify-center'
      style={{ borderRadius: '8px', overflow: 'hidden' }}
    >
      <iframe 
        loading="lazy" 
        className="w-full h-full"
        src="https://maps.google.com/maps?q=B%2015%20Bank%20Misr%20ST%20-%20Mansoura-Egypt&amp;t=m&amp;z=13&amp;output=embed&amp;iwloc=near" 
        title="B 15 Bank Misr ST - Mansoura-Egypt" 
        style={{ borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
        ></iframe>
        <Box className="address-details">
          <p className='p-3'>{t("about.addressDescription")}</p>
        </Box>
    </Box>
  )
}