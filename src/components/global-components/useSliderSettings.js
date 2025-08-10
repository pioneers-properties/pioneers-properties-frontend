import { useMemo } from 'react';

const useSliderSettings = (relatedItems) => {
    // Slider settings
    const settings = useMemo(() => ({
        dots: true,
        infinite: relatedItems.length > 4,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    dots: true,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    infinite: relatedItems.length > 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: relatedItems.length > 1,
                },
            },
        ],
    }), [relatedItems.length]);

    return settings;
};

export default useSliderSettings;