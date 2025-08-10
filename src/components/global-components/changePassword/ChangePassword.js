import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import useRedirectLoggedOutUser from "../../../customHook/useRedirectLoggedOutUser";
import {
  changePassword,
  logout,
  RESET,
} from "../../../redux/features/auth/authSlice";
import { sendAutomatedEmail } from "../../../redux/features/email/emailSlice";
import { useNavigate } from "react-router-dom";
import PasswordInput from "../auth/password-input/PasswordInput";
import Spinner from "../Spinner";
import { useDispatch, useSelector } from "react-redux";
import {Box} from "@mui/material";
import PageMenu from "../page-menu/PageMenu";
import { RegisterContext } from "../../../context/RegisterContext";
import { Context } from "../../../context/Context";
 

// Initial State
const initialState = {
  oldPassword: "",
  password2: "",
};

const ChangePassword = () => {
  // App useContext
  const { t, colors } = useContext(Context);

  // Use Redirect LoggedOut User
  useRedirectLoggedOutUser("/");
const { password, setPassword } = useContext(RegisterContext);
  // Form Data States
  const [formData, setFormData] = useState(initialState);
  // formData Passing
  const { oldPassword, password2 } = formData;

  // Auth State Select
  const { isLoading, user } = useSelector((state) => state.auth);

  // useDispatch
  const dispatch = useDispatch();

  // useNavigate
  const navigate = useNavigate();

  // Input Change Handle Function
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === "password") setPassword(value);
  };


  // Update Password Function
  const updatePassword = async (e) => {
    e.preventDefault();

    if (!oldPassword || !password || !password2) {
      return toast.error("All fields are required");
    }

    if (password !== password2) {
      return toast.error("Passwords do not match");
    }

    const userData = {
      oldPassword,
      password,
    };

    const emailData = {
      subject: "Password Changed - Pioneers Properties",
      send_to: user.email,
      reply_to: "info@pioneers-properties.com",
      template: "changePassword",
      url: "/forgot",
    };

    await dispatch(changePassword(userData));
    await dispatch(sendAutomatedEmail(emailData));
    await dispatch(logout());
    await dispatch(RESET(userData));
    navigate("/");
  };

  return (
      <PageMenu 
        firstLinkNav="/edit-profile" firstTitleNav={t("profile.editProfile")}
        secondLinkNav="/change-password" secondTitleNav={t("chPassword.changePassword")}
        >
        <Box className="p-5">
          <div className="change-password flex flex-col justify-center items-center">
            <h2 className="m-2">{t("chPassword.changePassword")}</h2>
            <Box 
              style={{
                  border: "1px solid var(--color-primary-variant)",
                  borderRadius: "5px",
                  boxShadow: "var(--shadow-color)",
                  padding : "20px",
                }}>
                <form onSubmit={updatePassword}>
                  <div className="flex flex-col justify-center items-start">
                    <label>{t("chPassword.curPass")}:</label>
                    <PasswordInput
                      placeholder={t("chPassword.curPass")}
                      name="oldPassword"
                      value={oldPassword}
                      handleInputChange={handleInputChange}
                      PasswordInputBackground={colors.grey[900]}
                      PasswordInputBorder={`1px solid ${colors.grey[100]}`}
                    />
                  </div>
                  <div className="flex flex-col justify-center items-start">
                    <label>{t("chPassword.newPass")}:</label>
                    <PasswordInput
                      placeholder={t("chPassword.newPass")}
                      name="password"
                      value={password}
                      handleInputChange={handleInputChange}
                      PasswordInputBorder={`1px solid ${colors.grey[100]}`}
                    />
                  </div>
                  <div className="flex flex-col justify-center items-start">
                    <label>{t("chPassword.confirmPass")}:</label>
                    <PasswordInput
                      placeholder={t("chPassword.confirmPass")}
                      name="password2"
                      value={password2}
                      handleInputChange={handleInputChange}
                      PasswordInputBorder={`1px solid ${colors.grey[100]}`}
                    />
                  </div>
                  <Box className="flex justify-center items-center">
                  {isLoading ? (
                    <Spinner />
                  ) : (
                    <button
                      type="submit"
                      className="btn mt-2"
                    >
                      {t("chPassword.changePassword")}
                    </button>
                  )}
                  </Box>
                </form>
            </Box>
          </div>
        </Box>
      </PageMenu>
  );
};

export default ChangePassword;