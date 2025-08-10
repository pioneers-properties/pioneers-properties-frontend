import React, { useContext, useEffect, useState } from 'react';
import {Box} from '@mui/material';
import { useTranslation } from "react-i18next";
import { Context } from '../../../context/Context';
import { Link } from 'react-router-dom';



const CTA = ()=>{
    // App Context
    const { btnState, btnHandling } = useContext(Context);
    // Translation
	const { t } = useTranslation();
    // State to manage loading status
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time (e.g., fetching images)
        const timer = setTimeout(() => {
            setLoading(false); // Set loading to false after images are "loaded"
        }, 1000); // Adjust the time as needed

        // Cleanup function to clear the timer
        return () => {
            clearTimeout(timer);
        };
    }, []);

    if (loading) {
        return <div></div>;
    }

    const handleClick = () => {
        btnHandling("thertlyActive");
    }
    return (
        <Box className='cta flex flex-col justify-center items-center'>
                <style>
                  {`
                    @keyframes borderAnimation {
                      0% {
                        border-color: transparent;
                      }
                      50% {
                        border-color: var(--color-primary);
                      }
                      100% {
                        border-color: transparent;
                      }
                    }

                    .infinity-border-link {
                      position: relative;
                      text-decoration: none;
                      color: inherit;
                      padding: 10px 20px;
                      border: 2px solid transparent;
                      border-radius: 5px;
                      animation: borderAnimation 2s infinite;
                      transition: color 0.3s ease;
                    }

                    .infinity-border-link:hover {
                      color: var(--color-primary);
                    }
                  `}
                </style>
                <Link
                    to="/properties"
                    className={`infinity-border-link ${btnState === "thertlyActive" ? "btn-active" : ""}`}
                    onClick={handleClick}
                    >{t("homeContainer.btn")}</Link>
        </Box>
    )
};
export default CTA;