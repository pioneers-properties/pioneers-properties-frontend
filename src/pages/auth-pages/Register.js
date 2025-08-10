import React, { useState, useEffect, useContext } from "react";
import "./Auth.css";
import Card from "../../components/global-components/card/Card";
import { BsCheck2All } from "react-icons/bs";
import { FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Spinner from "../../components/global-components/Spinner";
import PasswordInput from "../../components/global-components/auth/password-input/PasswordInput";
import { validateEmail } from "../../redux/features/auth/authService";
import { useDispatch, useSelector } from "react-redux";
import { RESET, sendVerificationEmail } from "../../redux/features/auth/authSlice";
import { useTheme } from "@mui/material";
import { tokens } from "../../theme";
import { RegisterContext } from "../../context/RegisterContext";
import { Context } from "../../context/Context";
import CountryCodeInput from "./CountryCodeInput";

// Initial State
const initialState = {
  name: "",
  email: "",
  role: "",
  password2: "",
};

const Register = () => {
  const [formData, setFormData] = useState(initialState);
  const { name, email, role, password2 } = formData;
  const { password, setPassword } = useContext(RegisterContext);
  const [phone, setPhone] = useState("");
  const { t, isLTR, setAnchorRegister, setImagePreview, roleKeyMap, setAnchorEl, goToLogin } = useContext(Context);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { isLoading, isLoggedIn, isSuccess } = useSelector((state) => state.auth);
  const [uCase, setUCase] = useState(false);
  const [num, setNum] = useState(false);
  const [sChar, setSChar] = useState(false);
  const [passLength, setPassLength] = useState(false);
  const timesIcon = <FaTimes color="red" size={15} />;
  const checkIcon = <BsCheck2All color="green" size={15} />;

  const switchIcon = (condition) => (condition ? checkIcon : timesIcon);

const handleInputChange = (e) => {
    if (!e || !e.target) {
        console.error("Event or event target is undefined");
        return; // Exit the function if e or e.target is undefined
    }
    const { name, value } = e.target;

    // Prevent saving empty role (first option)
    if (name === "role" && value === "") {
        setFormData({ ...formData, [name]: "" });
        return;
    }
    setFormData({ ...formData, [name]: value });
    if (name === "password") setPassword(value);
    if (name === "phone") setPhone(value);
};

  useEffect(() => {
    if (password.match(/([a-z].*[A-Z])|([A-Z].*[a-z])/)) setUCase(true);
    else setUCase(false);
    if (password.match(/([0-9])/)) setNum(true);
    else setNum(false);
    if (password.match(/([!,%,&,@,#,$,^,*,?,_,~])/)) setSChar(true);
    else setSChar(false);
    if (password.length > 5) setPassLength(true);
    else setPassLength(false);
  }, [password]);

  const registerUser  = async (e) => {
    e.preventDefault();
    if (!name || !phone || !email || !role || !password) {
      return toast.error("All fields are required");
    }
    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }
    if (!validateEmail(email)) {
      return toast.error("Please enter a valid email");
    }
    if (password !== password2) {
      return toast.error("Passwords do not match");
    }
    const userData = { name, phone, email, role, password };
    await dispatch(sendVerificationEmail(userData));
    await setAnchorRegister(false);
    await setAnchorEl(null);
    setImagePreview(null);
    setPassword("");
    // Navigate to CheckEmail page with email as state
    navigate("/check-email", { state: { email } });
  };

  useEffect(() => {
    if (isSuccess && isLoggedIn) {
      goToLogin();
    }
    dispatch(RESET());
  }, [isLoggedIn, isSuccess, dispatch, navigate, goToLogin]);

  const normalizedRole = role?.trim().toLowerCase();
  const roleKey = roleKeyMap[normalizedRole] || roleKeyMap[role];

  return (
    <div className="form" style={{ boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)" }}>
      <form onSubmit={registerUser}>
        {
            <style>
                {`
                    .numCode-content:active, select:focus {
                        color: ${colors.grey[500]};
                    }
                `}
            </style>
        }
        <div className="w-full flex justify-center items-center">
          <input
            type="text"
            placeholder={t("registerForm.name")}
            required
            name="name"
            value={name}
            onChange={handleInputChange}
            style={{
              backgroundColor: colors.grey[900],
              color: colors.grey[500],
              border: `1px solid`,
              direction: !isLTR ? 'rtl' : 'ltr',
            }}
          />
        </div>
        <div className="w-full flex justify-center items-center mt-2">
          <CountryCodeInput 
            phone={phone}
            setPhone={setPhone}
            handleInputChange={handleInputChange} // Pass the function correctly
          />
        </div>
        <div className="w-full flex justify-center items-center mt-2">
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
        <div className="w-full flex justify-center items-center mt-2">
          <select
            name="role"
            className="text-gray-400"
            value={roleKey}
            onChange={handleInputChange}
            style={{
              backgroundColor: colors.grey[900],
              border: `1px solid ${colors.grey[500]}`,
              padding: '0.5rem',
              direction: !isLTR ? 'rtl' : 'ltr',
            }}
          >
            <option value="">{t("dashboard.users.roles.selectRole")}</option>
            <option value="agent">{t("dashboard.users.roles.agent")}</option>
            <option value="seller">{t("dashboard.users.roles.seller")}</option>
            <option value="buyer">{t("dashboard.users.roles.buyer")}</option>
          </select>
        </div>
        <div className="w-full flex justify-center items-center">
          <PasswordInput 
            name="password" 
            placeholder={t("registerForm.password")}
            value={password} 
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="w-full flex justify-center items-center">
          <PasswordInput 
            name="password2" 
            placeholder={t("registerForm.confirmPassword")}
            value={password2} 
            handleInputChange={handleInputChange}
            onPaste={(e) => {
              e.preventDefault();
              toast.error("Cannot paste into input field");
              return false;
            }}
          />
        </div>
        {password && (
          <Card cardClass="group mt-2">
            <ul className="form-list">
              <li>
                <span className="indicator">
                  {switchIcon(uCase)}
                  &nbsp; {t("registerForm.uppercase")}
                </span>
              </li>
              <li>
                <span className="indicator">
                  {switchIcon(num)}
                  &nbsp; {t("registerForm.number")} (0-9)
                </span>
              </li>
              <li>
                <span className="indicator">
                  {switchIcon(sChar)}
                  &nbsp; {t("registerForm.specialCharacter")} (!@#$%^&*)
                </span>
              </li>
              <li>
                <span className="indicator">
                  {switchIcon(passLength)}
                  &nbsp; {t("registerForm.leastCharacter")}
                </span>
              </li>
            </ul>
          </Card>
        )}
        <button type="submit" className="tabs flex justify-center items-center mt-2 w-1/2">
          {isLoading ? <Spinner /> : <span>{t("registerForm.signUp")}</span>}
        </button>
      </form>
    </div>
  );
};

export default Register;
