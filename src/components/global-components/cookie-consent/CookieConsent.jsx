import React, { useState, useEffect, useCallback, useContext } from "react";
import "./CookieConsent.css";
import { Box } from "@mui/material";
import Cookies from "universal-cookie";
import { useTranslation } from "react-i18next";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSelector } from "react-redux";
import { useTheme } from "@mui/material";
import { tokens } from "../../../theme";
import { Context } from "../../../context/Context";

const cookies = new Cookies();

const CookieConsent = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false); // Start as false
  const { user } = useSelector((state) => state.auth);
  const { goToLogin } = useContext(Context);

  const handleAcceptCookies = useCallback(() => {
    try {
      cookies.set("cookiesAccepted", "true", { path: "/", maxAge: 3600 });
      cookies.set("username", user || "Guest", { path: "/", maxAge: 3600 });
      setIsVisible(false);
      toast.success(t("cookieThank"));
    } catch (error) {
      console.error("Error setting cookies:", error);
      toast.error(t("cookieErrorAccept"));
    }
  }, [t, user]);

  const handleGetCookie = useCallback(() => {
    try {
      const username = cookies.get("username");
      if (username) {
        alert(`${t("welcomeBack")}, ${username}!`);
      } else {
        alert(t("noCookie"));
        goToLogin(); // Redirect to login if no cookie found
      }
    } catch (error) {
      console.error("Error getting cookies:", error);
      toast.error(t("cookieErrorGet"));
    }
  }, [t, goToLogin]);

  const handleRejectCookies = useCallback(() => {
    try {
      cookies.set("cookiesAccepted", "true", { path: "/", maxAge: 3600 }); // Mark as accepted to hide consent
      cookies.remove("username", { path: "/" });
      setIsVisible(false);
      toast.info(t("cookieRejectMessage"));
    } catch (error) {
      console.error("Error removing cookies:", error);
      toast.error(t("cookieErrorReject"));
    }
  }, [t]);

  // Show consent only if cookiesAccepted is not "true"
  useEffect(() => {
    const cookiesAccepted = cookies.get("cookiesAccepted");
    if (cookiesAccepted !== "true") {
      setIsVisible(true); // Show the banner if cookies are not accepted
    } else {
      setIsVisible(false); // Hide the banner if cookies are accepted
    }
  }, []);

  // Expose a function to open cookie settings (show the banner) only once
  useEffect(() => {
    window.openCookieSettings = () => setIsVisible(true);
    return () => {
      // Clean up on unmount
      if (window.openCookieSettings) delete window.openCookieSettings;
    };
  }, []);
  return (
    <>
      {/* Uncomment the button below to always show a demo button for opening cookie settings */}
      {/*
      <button style={{ position: 'fixed', bottom: 10, right: 10, zIndex: 9999 }} onClick={() => setIsVisible(true)}>
        Open Cookie Settings
      </button>
      */}
      {isVisible ? (
        <Box className="cookie-consent"
          style={{
            background: colors.grey[900],
          }}
        >
          <p>{t("cookieDesc")}</p>
          <div className="cookie-buttons flex flex-row justify-evenly items-center">
            <button className="btn" onClick={handleAcceptCookies}>
              {t("cookieAccept")}
            </button>
            <button className="btnX" onClick={handleRejectCookies}>
              {t("cookieReject")}
            </button>
            <button className="btnX" onClick={handleGetCookie}>
              {t("getCookie")}
            </button>
          </div>
        </Box>
      ) : null}
      <ToastContainer />
    </>
  );
};

export default CookieConsent;
