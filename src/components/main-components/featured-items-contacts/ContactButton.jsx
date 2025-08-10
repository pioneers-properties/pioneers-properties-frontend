import { Tooltip } from '@mui/material'
import React from 'react'

export const ContactButton = ({
    title,
    tooltipTitile,
    link,
    icon,
    isLTR,
}) => {
 
  return (
    <Tooltip title={tooltipTitile} arrow placement='top'>
      <a
          href={link}
          className={`flex items-center justify-center listings-item-contact text-xs font-semibold rounded shadow-inner`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            direction: !isLTR ? 'rtl' : 'ltr',
          }}
      >
        <span className={`${isLTR ? "mr-2" : "ml-2"}`}>{title}</span>
        <span>{icon}</span>
      </a>
    </Tooltip>
  )
}
