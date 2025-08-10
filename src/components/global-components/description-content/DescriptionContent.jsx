import React, { useContext } from 'react'
import { Box } from '@mui/material'
import DOMPurify from "dompurify";
import { Context } from '../../../context/Context';

export const DescriptionContent = ({item}) => {
    // App Context
    const { i18n } = useContext(Context);
  return (
    <Box className="item-font p-2 w-full flex flex-row justify-between items-center"
        sx={{
            direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
        }}
    >
        {item?.description && (
            <span
                dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(item?.description),
                }}
            />
        )}
    </Box>
  )
}
