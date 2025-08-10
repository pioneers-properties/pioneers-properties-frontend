import React, { useEffect, useContext, useRef, useState } from 'react';
import "./Navbar.css";
import { Box, useTheme } from "@mui/material"; 
import { useLocation } from 'react-router-dom';
import { Context } from "../../../context/Context";
import { useTranslation } from "react-i18next";
import NavItems from './NavItems';
import { tokens } from "../../../theme";

const Navbar = ({
  navbarClass,
  items,
}) => {
  // Translation
  const { i18n } = useTranslation();
  // App Context
  const { activeNav, setActiveNav } = useContext(Context);
  // Navbar show/hide on scroll
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(window.scrollY);
  // Location
  const location = useLocation();
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Location Handling nav Effect
  useEffect(() => {
    setActiveNav(location.pathname);
  }, [location, setActiveNav]);

  const navItems = items.map(item => ({
    id: item.id,
    title: item.title[i18n.language] || item.title.en, // Fallback to English
    href: item.href,
  }));

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY.current) {
        // Scrolling down
        setShowNavbar(false);
      } else {
        // Scrolling up
        setShowNavbar(true);
      }
      lastScrollY.current = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Box 
      className={`${navbarClass} navbar-container`}
      style={{
        transition: 'top 0.3s',
        position: 'fixed',
        width: '100%',
        zIndex: 50,
        bottom: showNavbar ? 0 : '-80px', // adjust -80px to your navbar height
        overflowX: navItems.length > 5 ? 'auto' : 'hidden',
      }}>
      <Box className="nav-items">
        {navItems.map((item, index) => (
          <NavItems
            key={index}
            titleItem={item.title}
            hrefItem={item.href}
            clickItem={() => setActiveNav(item.href)}
            classItem={activeNav === item.href ? 'active nav-item' : 'nav-item'}
            styleItem={{
              color: colors.grey[500]
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

export default Navbar;
