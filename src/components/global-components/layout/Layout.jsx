import React, { useState, useContext, useEffect } from "react";
import Header from "../header/Header";
import Footer from "../../global-components/footer/Footer";
import Navbar from "../navbar/Navbar";
import BackToTopButton from "../../global-components/goToTopButton/BackToTopButton";
import { Box } from "@mui/material";
import { Context } from "../../../context/Context";
import Loader from "../Loader";
import { FavoritesCompareComponent } from "../../main-components/favorites-compare-component/FavoritesCompareComponent";
import { RegisterationMenu } from "../registeration-menu/RegisterationMenu";
import { ThemeModeIcon } from "../ThemeModeIcon";
import { MiniChatContainer } from "../mini-chat-container/MiniChatContainer";
import { useSelector } from "react-redux";
import { selectIsLoggedIn } from "../../../redux/features/auth/authSlice";
import CompareIcon from "../compare-icon/CompareIcon";
import { ChatBot } from "../chat-bot/ChatBot";


const Layout = ({
  children,
  Content,
  newShowContainer,
  cookiesContainer,
  contentClass,
  headerClass,
  headerBackground,
}) => {
  // App Context
  const { user, backToTop } = useContext(Context);
  // Loading State
  const [loading, setLoading] = useState(true);
  // Selecting Login Status
  const isLoggedIn = useSelector(selectIsLoggedIn);
  // Loading Handling Nav Effect
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer); // Cleanup the timer on component unmount
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <Box
          className="app-container w-full flex flex-col">
          {cookiesContainer}
          <Header headerClass={headerClass} headerBackground={headerBackground} />
          <FavoritesCompareComponent />
          <RegisterationMenu />
          <div className="w-full flex items-center justify-center">{newShowContainer}</div>
          <div className={`${contentClass} relative w-full flex flex-row items-center`}>
            <Navbar
              navbarClass="layout-navbar"
              items={Content} />
            <CompareIcon />
            <Box className="w-full">
              {children}
              <BackToTopButton backToTop={backToTop} />
              {
                isLoggedIn && (user?.role === "admin" || user?.role === "superadmin" || user?.role === "author") ?
                  <MiniChatContainer />
                  :
                  <>
                  <ChatBot />
                  </>
              }
              <ThemeModeIcon />
              <Footer />
            </Box>
          </div>
        </Box>
       )}
    </>
  );
};

export default Layout;