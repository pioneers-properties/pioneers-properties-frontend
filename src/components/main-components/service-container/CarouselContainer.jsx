import React, { useEffect, useState, useMemo, useContext } from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "../../../pages/main-pages/services/services.css";
import { BiCheck } from "react-icons/bi";
import { Box } from "@mui/material";
import servicesItems from '../../../data/servicesItems'; // Import the services JSON
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Context } from "../../../context/Context";

function CarouselContainer() {
  const { i18n, colors } = useContext(Context);
  const items = useMemo(() => servicesItems || [], []);
  
  const carouselItem = useMemo(() => {
    return items.map((item) => ({
      id: item.id,
      name: item.name[i18n.language] || item.name.en, // Fallback to English
      desc: item.desc[i18n.language] || item.desc.en, // Fallback to English
      icon: item.icon,
    }));
  }, [i18n.language, items]);

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselItem.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [carouselItem.length]);

  // Manual navigation
  const goToPrev = () => setCurrentIndex((prev) => (prev - 1 + carouselItem.length) % carouselItem.length);
  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % carouselItem.length);

  if (!carouselItem.length) return null;

  return (
    <div className="relative mx-auto w-full">
      <div className="overflow-hidden" style={{ borderRadius: '0px 0px 10px 10px' }}>
        <Item item={carouselItem[currentIndex]} colors={colors} />
      </div>
      <button
        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-opacity-70 rounded-full p-2 shadow"
        onClick={goToPrev}
        aria-label="Previous"
        style={{ zIndex: 2, color: colors.grey[500], background: colors.grey[900] }}
      >
        <FaChevronLeft />
      </button>
      <button
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-opacity-70 rounded-full p-2 shadow"
        onClick={goToNext}
        aria-label="Next"
        style={{ zIndex: 2, color: colors.grey[500], background: colors.grey[900] }}
      >
        <FaChevronRight />
      </button>
      <div className="flex justify-center mt-2 space-x-2">
        {carouselItem.map((_, idx) => (
          <button
            key={idx}
            className={`w-3 h-3 rounded-full`}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            style={{
              background: idx === currentIndex ? "var(--color-primary)" : colors.grey[500],
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default CarouselContainer;

function Item({ item, colors }) {
  return (
    <article className="service__head p-6">
      <Box className="flex flex-col justify-center items-center">
        <span
          style={{
            backgroundColor: colors.grey[900],
            borderRadius: '50%',
            width: '30px',
            height: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >{item.icon}</span>
        <h3 className="mt-2">{item.name}</h3>
      </Box>
      <div className="flex flex-row justify-center items-center mt-2">
        <BiCheck size="20px" />
        <p className="ml-2">{item.desc}</p>
      </div>
    </article>
  );
}
