// HeroSection.jsx
import React, { useState, useEffect, useContext, useRef } from 'react';
import PopUpImage from "../../../assets/services-images/popup-image.png";
import serviceImage1 from "../../../assets/services-images/service-image1.png";
import serviceImage2 from "../../../assets/services-images/service-image2.png";
import serviceImage3 from "../../../assets/services-images/service-image3.png";
import serviceImage4 from "../../../assets/services-images/service-image4.png";
import serviceImage5 from "../../../assets/services-images/service-image5.png";
import serviceImage6 from "../../../assets/services-images/service-image6.png";
import serviceImage7 from "../../../assets/services-images/service-image7.png";
import serviceImage8 from "../../../assets/services-images/service-image8.png";
import "./HeroSection.css";
import { Context } from '../../../context/Context';
import { Link } from 'react-router-dom';

const HeroSection = () => {
    const { t, i18n, isLTR, colors } = useContext(Context);

    const servicesItems = [
        { id: 1, serviceImage: serviceImage1, serviceTitle: t("hero.service1.title") },
        { id: 2, serviceImage: serviceImage2, serviceTitle: t("hero.service2.title") },
        { id: 3, serviceImage: serviceImage3, serviceTitle: t("hero.service3.title") },
        { id: 4, serviceImage: serviceImage4, serviceTitle: t("hero.service4.title") },
        { id: 5, serviceImage: serviceImage5, serviceTitle: t("hero.service5.title") },
        { id: 6, serviceImage: serviceImage6, serviceTitle: t("hero.service6.title") },
        { id: 7, serviceImage: serviceImage7, serviceTitle: t("hero.service7.title") },
        { id: 8, serviceImage: serviceImage8, serviceTitle: t("hero.service8.title") },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const sliderIntervalRef = useRef(null);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % servicesItems.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + servicesItems.length) % servicesItems.length);
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };


    // Start slider interval
    const startSlider = () => {
        if (sliderIntervalRef.current) return;
        sliderIntervalRef.current = setInterval(nextSlide, 5000);
    };

    // Stop slider interval
    const stopSlider = () => {
        if (sliderIntervalRef.current) {
            clearInterval(sliderIntervalRef.current);
            sliderIntervalRef.current = null;
        }
    };

    useEffect(() => {
        startSlider();
        return () => stopSlider();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section
            className="hero-section w-full flex flex-col p-4"
            style={{
                background: `linear-gradient(to right, ${colors.grey[900]}, ${colors.grey[900]}, var(--color-primary))`,
                overflow: 'hidden'
            }}
        >
            <div className="w-full px-3 text-center flex justify-center items-center flex-col">
                <h2 className="text-center text-xl font-extrabold mb-1">{t("hero.title")}</h2>
                <p className="text-center text-sm mb-8">{t("hero.desc")}</p>
                <div className='services-contents w-full flex justify-around'>
                    <div className='popup-image-container flex flex-col justify-center items-center'>
                        {isLoading ? (
                            <LoadingSkeleton />
                        ) : (
                            <>
                                <div className='transition-transform duration-300 hover:scale-105 popup-image relative inset-0 flex items-center justify-center'>
                                    <img
                                        src={PopUpImage}
                                        alt="Popup-image"
                                        className="w-full h-auto object-cover rounded-lg shadow-lg"
                                    />
                                    <div className='popup-top-content absolute flex justify-between w-full'>
                                        <span className='resale text-black'
                                            style={{
                                                marginLeft: i18n.language === "en" ? '38px' : i18n.language === "de" ? '19px' : i18n.language === "fr" ? '35px' : i18n.language === "zh" ? '47px' : '',
                                                marginRight: !isLTR ? '61px' : '',
                                            }}
                                        >{t("hero.services.resale")}</span>
                                        <span 
                                             style={{
                                                marginLeft: !isLTR ? '47px' : '',
                                                marginRight: i18n.language === "en" ? '62px' : i18n.language === "de" ? '47px' : i18n.language === "fr" ? '58px' : i18n.language === "zh" ? '70px' : '',
                                            }}
                                            className='rental text-black'>{t("hero.services.rental")}</span>
                                    </div>
                                    <div className='popup-top-content absolute flex justify-between w-full'>
                                        <span 
                                         style={{
                                            marginLeft: i18n.language === "en" ? '41px' : i18n.language === "de" ? '42px' : i18n.language === "fr" ? '40px' : i18n.language === "zh" ? '65px' : '',
                                            marginRight: !isLTR ? '50px' : '',
                                        }}
                                        className='airBnb text-black'>{t("hero.services.airBnb")}</span>
                                        <span 
                                         style={{
                                            marginLeft: !isLTR ? '47px' : '',
                                            marginRight: i18n.language === "en" ? '57px' : i18n.language === "de" ? '59px' : i18n.language === "fr" ? '61px' : i18n.language === "zh" ? '42px' : '',
                                        }}
                                        className='other text-black'>{t("hero.services.other")}</span>
                                    </div>
                                </div>
                                <Link
                                    to="/services"
                                    className="explore-button mt-3 item-font inline-block shadow-md text-black rounded p-3 font-semibold transition-colors duration-300 focus:outline-none focus:ring-4"
                                    aria-label="Explore Properties">
                                    {t("hero.link")}
                                </Link>
                            </>
                        )}
                    </div>
                    <div className='services-slider flex flex-col justify-center items-center'>
                        <div 
                            className="slider-container relative flex flex-col justify-center items-center"
                            onMouseEnter={stopSlider}
                            onMouseLeave={startSlider}
                        >
                            {isLoading ? <LoadingSkeleton /> : <ServiceItem item={servicesItems[currentIndex]} />}
                            <div className='absolute top-1/2 flex justify-between w-full transform -translate-y-1/2'>
                                <button onClick={prevSlide} className="slider-button item-tool">❮</button>
                                <button onClick={nextSlide} className="slider-button item-tool">❯</button>
                            </div>
                        </div>
                    </div>
                </div>
                {isLoading ? (
                    <div className="loading-skeleton-item flex justify-evenly items-center mt-2 overflow-y-auto w-80">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div key={index} className="bg-gray-300 rounded-lg w-10 h-10 animate-pulse mb-3"></div>
                        ))}
                    </div>
                ) : (
                    <div className="small-images-container flex justify-center mt-2 overflow-y-auto">
                        {servicesItems.map((item, index) => (
                            <img
                                key={item.id}
                                src={item.serviceImage}
                                alt={`Service ${item.id}`}
                                className={`small-image ${currentIndex === index ? 'active' : ''}`}
                                onClick={() => goToSlide(index)}
                                style={{
                                    cursor: 'pointer',
                                    width: '60px',
                                    height: 'auto',
                                    margin: '0 5px',
                                    border: currentIndex === index ? '2px solid' : 'none',
                                    borderRadius: '5px'
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

const ServiceItem = ({ item }) => (
    <div className="service-item flex flex-col items-center">
        <img
            src={item.serviceImage}
            alt={`Service ${item.id}`}
            className="transition-transform duration-300 hover:scale-105 service-image shadow-lg"
        />
        <h3 className="service-title text-lg font-bold mt-3">{item.serviceTitle}</h3>
    </div>
);

const LoadingSkeleton = () => (
    <div className="loading-skeleton flex flex-col items-center">
        <div className="bg-gray-300 rounded-lg w-64 h-32 animate-pulse mb-3"></div>
        <div className="bg-gray-300 rounded w-32 h-6 animate-pulse"></div>
    </div>
);

export default HeroSection;
