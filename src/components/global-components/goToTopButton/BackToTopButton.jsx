import React, { useContext, useState, useEffect, useCallback, useMemo } from "react";
import { TbArrowBadgeUpFilled } from "react-icons/tb";
import "./BackToTopButton.css";
import { Box, Tooltip } from '@mui/material';
import { Context } from "../../../context/Context";

const BackToTopButton = ({ backToTop }) => {
    const { i18n, t, colors } = useContext(Context);
    const [scrollProgress, setScrollProgress] = useState(0);

    // Memoize the handleScroll function to avoid re-creating it on every render
    const handleScroll = useCallback(() => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollTop = window.scrollY;
        const progress = (scrollTop / totalHeight) * 100;
        setScrollProgress(progress);
    }, []);

    // Attach and detach the scroll event listener
    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [handleScroll]);

    // Scroll To Top Of Window
    const goToTop = () => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    };

    // Memoize the inline styles for the button position
    const buttonStyle = useMemo(
        () => ({
            left: i18n.language === "en" ? "0px" : "unset",
            right: i18n.language === "ar" ? "0px" : "unset",
            border: "1px solid",
            backgroundColor: colors.grey[600],
        }),
        [i18n.language, colors]
    );

    return (
        <Box className="scroll-container">
            {backToTop && (
                <Tooltip title={t("backToTop")} placement={i18n.language === 'ar' ? "left" : "right"} arrow>
                    <div
                        id="myBtn"
                        onClick={goToTop}
                        style={buttonStyle}
                    >
                       <TbArrowBadgeUpFilled style={{
                            color: "var(--color-primary)",
                            fontSize: "18px",
                        }} className="scroll-icon" />
                    </div>
                </Tooltip>
            )}
        </Box>
    );
};

export default BackToTopButton;