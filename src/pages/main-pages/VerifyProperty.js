import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loader from "../../components/global-components/Loader";
import { RESET } from "../../redux/features/auth/authSlice";
import { verifyProperty } from "../../redux/features/property/propertySlice";
import Spinner from "../../components/global-components/Spinner";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const VerifyProperty = () => {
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
  // Verify Property Function
  const verifyPropertyHandler = async () => {
    setLoading(true);
    const resultAction = await dispatch(verifyProperty(verificationToken));
    setLoading(false);
    if (verifyProperty.fulfilled.match(resultAction)) {
      // Get property and token from backend response
      const { property, token } = resultAction.payload || {};
      if (property && token) {
        localStorage.setItem("token", token);
        localStorage.setItem("property", JSON.stringify(property));
      }
      navigate("/properties");
    }
    await dispatch(RESET());
  };

  return (
    <section>
      {isLoading && <Loader />}
      <div className="flex flex-col justify-center items-center h-80">
        <h1
          style={{
            color: "var(--color-primary)",
          }}
        >
          {t("registerForm.verifyProperty")}
        </h1>
        <p>{t("registerForm.verBelow")}</p>
        <br />
        <div className="submit-content flex justify-center items-center">
          <button
            onClick={verifyPropertyHandler}
            className="tabs flex justify-center items-center w-1/2"
          >
            {loading ? <Spinner /> : <span>{t("registerForm.verifyProperty")}</span>}
          </button>
        </div>
      </div>
    </section>
  );
};

export default VerifyProperty;