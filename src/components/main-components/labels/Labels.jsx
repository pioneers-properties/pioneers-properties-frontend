import { Box } from '@mui/material'
import React from 'react'

const Labels = ({colors, tag}) => {
  return (
    <Box className={`labels mb-2 space-x-1 font-semibold uppercase mx-1`}>
        <span
          style={{ 
                  backgroundColor: tag.color,
                  color: colors.grey[900],
            }}
          className="px-2 py-[2px] rounded-sm select-none"
        >
        {tag.label}
        </span>
    </Box>
  )
}

export default Labels
