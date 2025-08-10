import React from 'react'
import { Box } from '@mui/material'
import MediaLinks from '../MediaLinks'
import LogoContent from '../../LogoContent'

const HeadingContent = () => {
  return (
    <Box 
        className="flex flex-col justify-between items-center w-1/2"
        style={{
            height: '130px',
        }}
    >
        <LogoContent width="180px" />
        <MediaLinks />
    </Box>
  )
}

export default HeadingContent