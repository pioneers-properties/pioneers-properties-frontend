import React, { useContext, useState } from "react";
import  "./Auth.css";
import { AiOutlineMail } from "react-icons/ai";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Spinner from "../../components/global-components/Spinner";
import {Box} from '@mui/material';
import { validateEmail } from "../../redux/features/auth/authService";
import { forgotPassword } from "../../redux/features/auth/authSlice";
import { useDispatch } from "react-redux";
import { useTheme } from "@mui/material";
import { tokens } from "../../theme";
import { Context } from "../../context/Context";

const Forgot = () => {
  // Translation
  const { t, i18n, handleGoToLogin } = useContext(Context);
  // Email States
  const [email, setEmail] = useState("");
  // Loading States
  const [isLoading, setIsLoading] = useState(false);

  // Use Dispatch
  const dispatch = useDispatch();
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  // Forgot Function
  const forgot = async (e) => {
    e.preventDefault();
    if (!email) {
      return toast.error("Please enter an email");
    }

    if (!validateEmail(email)) {
      return toast.error("Please enter a valid email");
    }
    setIsLoading(true);
    const userData = {
      email,
    };
  
    await dispatch(forgotPassword(userData));
    setEmail("");
    setIsLoading(false);
  };



  return (
    <div className={`auth p-3`}>
      <div className="form"
      style={{
        background: colors.grey[900],
      }}
      >
        <div className="flex flex-col justify-center items-center">
          <AiOutlineMail size={35} 
            style={{
                color: "var(--color-primary)",
              }}
          />
          <h1
          style={{
            color: "var(--color-primary)",
          }}
          >{t("registerForm.forgotPassword")}</h1>
        </div>
        <form onSubmit={forgot}>
        <div className="w-full flex justify-center items-center mt-2">
          <input
            type="email"
            placeholder={t("registerForm.email")}
            required
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              backgroundColor: colors.grey[900],
              color: colors.grey[500],
              border: `1px solid`,
              direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
            }}
          />
        </div>
          <Box className="submit-content flex justify-center items-center mt-2">
            <button type="submit" className="tabs flex justify-center items-center w-full">
              {
                isLoading ? <Spinner />
                :
                <span>{t("registerForm.resetPassword")}</span>
                }
            </button>
          </Box>
          <br />
          <div className="w-full flex flex-row justify-around items-center">
            <span>
              <Link to="/">{t("home")}</Link>
            </span>
            <span onClick={handleGoToLogin} className="links cursor-pointer">
             {t("registerForm.Login")}
            </span>
          </div>
        </form>
      </div>
  </div>
  );
};

export default Forgot;