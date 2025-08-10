import React, { useEffect } from "react";
import Routes from "./routes";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios";
import { GoogleOAuthProvider } from "@react-oauth/google";
// import Cursor from "./components/global-components/Cursor";
import { ContextProvider } from "./context/Context";
import { useDispatch, useSelector } from "react-redux";
import {
  getLoginStatus,
  selectUser,
  getUser,
} from "./redux/features/auth/authSlice";
import ScrollProgressBar from "./components/global-components/scroll-progress-bar/ScrollProgressBar";
import "./App.css"
import { RegisterProvider } from "./context/RegisterContext";




axios.defaults.withCredentials = true;

export const App = ()=> {
  // Theme State
  const [theme, colorMode] = useMode();
  // User Select
  const user = useSelector(selectUser);
  // Login Status
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  // getLoginStatus Side Effect
  useEffect(() => {
    const fetchLoginStatus = async () => {
      await dispatch(getLoginStatus());
      if (isLoggedIn && !user) {
        await dispatch(getUser());
      }
    };
    fetchLoginStatus();
  }, [dispatch, isLoggedIn, user]);

  return (
        <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
          <ColorModeContext.Provider value={colorMode}>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <div className="app flex flex-col items-center">
                <ScrollProgressBar />
                <ToastContainer />
                <RegisterProvider>
                  <ContextProvider>
                    <Routes user={user} />
                  </ContextProvider>
                </RegisterProvider>
              </div>
            </ThemeProvider>
          </ColorModeContext.Provider>
        </GoogleOAuthProvider>
  );
}