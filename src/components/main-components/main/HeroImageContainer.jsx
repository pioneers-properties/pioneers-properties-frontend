import React, { useContext } from 'react';
import HeroImage from "../../../assets/hero-image.jpg";
import { Context } from '../../../context/Context';

export const HeroImageContainer = () => {
    const { t } = useContext(Context);
  return (
    <article className="main__card flex flex-col justify-center items-center">
        <span className='main-title'>
            {t("homeContainer.heroTitle")}
        </span> 
        <span className='main-image'>
            <img src={HeroImage} alt="Hero" className='hero-image' />
            <div className="overlay"></div> 
        </span>
    </article>
  )
}
