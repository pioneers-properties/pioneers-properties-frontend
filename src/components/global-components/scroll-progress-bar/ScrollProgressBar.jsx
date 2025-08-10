import React, { useEffect, useState, useCallback, useMemo } from "react";
import "./ScrollProgressBar.css"; // Import the CSS for styling
import i18n from "../../../translation/i18n";

const ScrollProgressBar = () => {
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

  // Memoize the inline styles for the progress bar
  const progressBarStyle = useMemo(
    () => ({
      left: i18n.language === "en" ? "0" : "",
      right: i18n.language === "ar" ? "0" : "",
      width: `${scrollProgress}%`,
    }),
    [i18n.language, scrollProgress]
  );

  return <div className="progress-bar" style={progressBarStyle} />;
};

export default ScrollProgressBar;