import { Box } from '@mui/material'
import React, { useContext } from 'react'
import { Context } from '../../../context/Context'

const PrivacyPolicy = () => {
    // App Context
    const { t, i18n } = useContext(Context);

  return (
    <section className="content-section flex flex-col justify-center items-center">
        <h2 className='mt-3'>{t("privacyPolicy.title")}</h2>
        <Box className="description__container w-full p-3"
        style={{
          direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
        }}
        >
            <p dangerouslySetInnerHTML={{ __html: t("privacyPolicy.description") }} />
        </Box>
    </section>
  )
}

export default PrivacyPolicy