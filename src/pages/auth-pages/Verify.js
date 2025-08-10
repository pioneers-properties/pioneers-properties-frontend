import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loader from "../../components/global-components/Loader";
import { RESET, verifyUser } from "../../redux/features/auth/authSlice";
import Spinner from "../../components/global-components/Spinner";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";




const Verify = () => {
  // Translation
  const { t } = useTranslation();
  // use Dispatch
  const dispatch = useDispatch();
  // useNavigate
  const navigate = useNavigate();
  // Token Params
  const { verificationToken } = useParams();
  // Loading States
  const [loading, setLoading] = useState(false);
  // Auth State Select
  const { isLoading } = useSelector((state) => state.auth);
  // Verify Account Function
  const verifyAccount = async () => {
    setLoading(true);
    const resultAction = await dispatch(verifyUser(verificationToken));
    setLoading(false);
    if (verifyUser.fulfilled.match(resultAction)) {
      // Get user and token from backend response
      const { user, token } = resultAction.payload || {};
      if (user && token) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        // If you have a setUser action in Redux, dispatch it here
        // dispatch(setUser(user));
      }
      navigate("/");
    }
    await dispatch(RESET());
  };

  return (
    <section>
      {isLoading && <Loader />}
      <div className="flex flex-col justify-center items-center h-80">
        <h1 className="text-2xl font-bold mb-4"
          style={{
            color: "var(--color-primary)",
          }}
          >{t("registerForm.accountVerification")}</h1>
        <p>{t("registerForm.verBelow")}</p>
        <br />
        <div className="submit-content flex justify-center items-center">
          <button onClick={verifyAccount} className="tabs flex justify-center items-center w-1/2">
            {
              loading ? <Spinner />
              :
              <span>{t("registerForm.verifyAccount")}</span>
            }
          </button>
        </div>
      </div>
    </section>
  );
};

export default Verify;