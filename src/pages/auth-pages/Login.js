import React, { useState, useEffect, useContext, useCallback } from "react";
import "./Auth.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { validateEmail } from "../../redux/features/auth/authService";
import {
  login,
  loginWithGoogle,
  loginWithFacebook,
  RESET,
  sendLoginCode,
} from "../../redux/features/auth/authSlice";
import Spinner from "../../components/global-components/Spinner";
import { Box } from "@mui/material";
import PasswordInput from "../../components/global-components/auth/password-input/PasswordInput";
import { FaGoogle, FaFacebook, FaLinkedin } from 'react-icons/fa';
import FacebookLogin from "@greatsumini/react-facebook-login";
import { useTranslation } from "react-i18next";
import { Context } from "../../context/Context";

// Initial State
const initialState = {
  email: "",
  password: "",
};

const Login = () => {
  const [formData, setFormData] = useState(initialState);
  const { email, password } = formData;
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLTR, colors, setAnchorRegister, setAnchorEl } = useContext(Context);
  const { isLoading, isLoggedIn, isSuccess, isError, twoFactor } =
    useSelector((state) => state.auth);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const loginUser = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return toast.error("All fields are required");
    }

    if (!validateEmail(email)) {
      return toast.error("Please enter a valid email");
    }
    const userData = {
      email,
      password,
    };

    await dispatch(login(userData));
    setAnchorRegister(false);
    setAnchorEl(null);
  };

  useEffect(() => {
    if (isSuccess && isLoggedIn) {
      navigate("/");
    }

    if (isError && twoFactor) {
      dispatch(sendLoginCode(email));
      navigate(`/loginWithCode/${email}`);
    }

    dispatch(RESET());
  }, [isLoggedIn, isSuccess, dispatch, navigate, isError, twoFactor, email]);

  // Google Login Callback
  const googleLogin = useCallback(async (response) => {
    try {
      await dispatch(
        loginWithGoogle({ userToken: response.credential })
      );
      setAnchorRegister(false);
      setAnchorEl(null);
    } catch (error) {
      console.log("Login Failed");
      toast.error("Login Failed");
    }
  }, [dispatch, setAnchorRegister, setAnchorEl]);

  useEffect(() => {
    const initializeGoogleSignIn = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: {process.env.REACT_APP_GOOGLE_CLIENT_ID},
          callback: googleLogin,
        });
      }
    };

    initializeGoogleSignIn();
  }, [googleLogin]);

  // Facebook Login Callback
  const facebookLogin = async (response) => {
    if (response.accessToken) {
      try {
        await dispatch(
          loginWithFacebook({ accessToken: response.accessToken })
        );
        navigate("/");
      } catch (error) {
        console.log("Login Failed");
        toast.error("Login Failed");
      }
    } else {
      console.log("Login Failed");
      toast.error("Login Failed");
    }
  };

  const handleLinkedInLogin = () => {
    const clientId = {process.env.REACT_APP_LINKEDIN_CLIENT_ID};
    const redirectUri = 'https://pioneers-properties.com/linkedin/callback';
    const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&scope=r_liteprofile%20r_emailaddress`;
    window.location.href = authUrl;
  };

  return (
    <div
      className="form"
      style={{
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
      }}>
      <form className="h-full" onSubmit={loginUser}>
        <Box className="flex flex-col justify-center items-center w-full h-full">
          <div className="w-full flex flex-row justify-center items-center">
            <input
              type="email"
              placeholder={t("registerForm.email")}
              required
              name="email"
              value={email}
              onChange={handleInputChange}
              style={{
                backgroundColor: colors.grey[900],
                color: colors.grey[500],
                border: `1px solid`,
                direction: !isLTR ? 'rtl' : 'ltr',
              }}
            />
          </div>
          <PasswordInput
            name="password"
            placeholder={t("registerForm.password")}
            value={password}
            handleInputChange={handleInputChange}
          />
          <Box className="submit-content mt-2 flex justify-center items-center">
            <button
              type="submit"
              className="tabs flex justify-center items-center w-1/2"
            >
              {isLoading ? <Spinner /> : <span>{t("registerForm.Login")}</span>}
            </button>
          </Box>
          <div className="w-full flex flex-row items-center text-center my-4">
            <div
              className="w-1/2 border-t"
              style={{ borderColor: colors.grey[500] }}
            ></div>
            <span 
              style={{ color: colors.grey[500] }}
              className="or-text">
              {t("registerForm.or")}
            </span>
            <div
              className="w-1/2 border-t"
              style={{ borderColor: colors.grey[500] }}
            ></div>
          </div>
        </Box>
      </form>
      <Box className="login-buttons flex flex-row justify-evenly items-center">
        <button
          onClick={() => window.google.accounts.id.prompt()}
          className="google-login-button"
        >
          <FaGoogle />
        </button>
        <FacebookLogin
          appId={process.env.REACT_APP_FACEBOOK_APP_ID}
          autoLoad={false}
          fields="name,email,picture"
          onSuccess={facebookLogin}
          onFailure={() => {
            console.log("Login Failed");
            toast.error("Login Failed");
          }}
          className="facebook-login-button" 
          render={({ onClick }) => (
            <button onClick={onClick} className="facebook-login-button">
              <FaFacebook />
            </button>
          )}
        />
        <button
          onClick={handleLinkedInLogin}
          className="linkedin-login-button"
        >
          <FaLinkedin />
        </button>
      </Box>
      <br />
      <Box className="flex flex-row justify-center items-center w-full">
        <span className="item-font forget">
          <Link to="/forget">{t("registerForm.forgotPassword")}</Link>
        </span>
      </Box>
    </div>
  );
};

export default Login;
