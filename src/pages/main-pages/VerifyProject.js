import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loader from "../../components/global-components/Loader";
import { RESET } from "../../redux/features/auth/authSlice";
import { verifyProject } from "../../redux/features/project/projectSlice";
import Spinner from "../../components/global-components/Spinner";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const VerifyProject = () => {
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
  // Verify Project Function
  const verifyProjectHandler = async () => {
    setLoading(true);
    const resultAction = await dispatch(verifyProject(verificationToken));
    setLoading(false);
    if (verifyProject.fulfilled.match(resultAction)) {
      // Get Project and token from backend response
      const { project, token } = resultAction.payload || {};
      if (project && token) {
        localStorage.setItem("token", token);
        localStorage.setItem("project", JSON.stringify(project));
      }
      navigate("/projects");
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
          {t("registerForm.verifyProject")}
        </h1>
        <p>{t("registerForm.verBelow")}</p>
        <br />
        <div className="submit-content flex justify-center items-center">
          <button
            onClick={verifyProjectHandler}
            className="tabs flex justify-center items-center w-1/2"
          >
            {loading ? <Spinner /> : <span>{t("registerForm.verifyProject")}</span>}
          </button>
        </div>
      </div>
    </section>
  );
};

export default VerifyProject;