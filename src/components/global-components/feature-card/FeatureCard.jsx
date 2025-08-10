import React, { useEffect, useRef, useState  } from 'react';
import { motion } from 'framer-motion';


const FeatureCard = ({ title, description, icon }) => {
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);
    // Intersection Observer to detect when the card is in view
    useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
        if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect(); // Stop observing once the card is visible
        }
        },
        { threshold: 0.1 } // Trigger when 10% of the card is visible
    );

    if (cardRef.current) {
        observer.observe(cardRef.current);
    }

    return () => {
        if (cardRef.current) {
        observer.unobserve(cardRef.current);
        }
    };
    }, []);
    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 40 }} // Increased y value for slower movement
            animate={isVisible ? { opacity: 1, y: 0 } : {}} // Animate when visible
            transition={{ duration: 0.8 }} // Increased duration for slower animation
         className="border shadow-md rounded-xl p-8 text-center hover:shadow-xl transition-shadow duration-300">
            <div className="text-customColor mb-5 flex justify-center" aria-hidden="true">
                {icon}
            </div>
            <h3 className="text-xl font-semibold mb-3">{title}</h3>
            <p className="text-center text-gray-400 text-sm">{description}</p>
        </motion.div>
    );
};

export default FeatureCard